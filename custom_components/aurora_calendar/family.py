"""Authenticated metadata-only family profiles."""
import asyncio
import json
import math
import re
from copy import deepcopy
from datetime import date
from urllib.parse import unquote, urlsplit

import voluptuous as vol
from homeassistant.components import websocket_api
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util
from .coordinator import DEFAULT_VIEW_MODE, VIEW_MODES

STORAGE_VERSION = 1
STORAGE_KEY = "aurora_calendar.family"
SECTIONS = {"hero", "badges", "recurring_dates", "calendar", "tasks"}


class FamilyStore(Store):
    async def _async_migrate_func(self, old_major_version, old_minor_version, old_data):
        raise NotImplementedError(f"Unsupported Aurora Family storage version {old_major_version}.{old_minor_version}")


def normalize_profile(value):
    """Validate metadata at the write boundary without accepting runtime URLs or bytes."""
    def visit(node, path=(), depth=0):
        if depth > 14:
            raise ValueError("Profile metadata is too deeply nested")
        if isinstance(node, dict):
            if len(node) > 100 or any(not isinstance(k, str) or not re.fullmatch(r"[A-Za-z0-9_:-]{1,80}", k) for k in node):
                raise ValueError("Invalid metadata keys")
            for key, item in node.items():
                if key == "source" and item:
                    if not isinstance(item, str):
                        raise ValueError("Photo references must be strings")
                    uri = urlsplit(item)
                    legacy = path == ("calendar", "day_media", "media") and (
                        item.startswith("/local/") or (uri.scheme == "https" and uri.hostname)
                    ) and not (uri.username or uri.password or uri.query or uri.fragment)
                    if not legacy and (uri.scheme != "media-source" or uri.netloc not in {"image_upload", "media_source"}
                            or not uri.path.strip("/") or uri.query or uri.fragment
                            or ".." in unquote(uri.path).split("/") or "\\" in unquote(uri.path)):
                        raise ValueError("Choose a stable local Home Assistant photo")
                if key == "start_date":
                    if not isinstance(item, str) or not re.fullmatch(r"\d{4}-\d{2}-\d{2}", item):
                        raise ValueError("Invalid start date")
                    date.fromisoformat(item)
                if key == "recurrence" and item not in ("none", "weekly", "monthly", "yearly"):
                    raise ValueError("Invalid recurrence")
                visit(item, (*path, key), depth + 1)
        elif isinstance(node, list):
            if len(node) > 100:
                raise ValueError("Too many metadata entries")
            for item in node:
                visit(item, path, depth + 1)
        elif isinstance(node, str):
            decoded = unquote(node).lower()
            if (len(node) > 1024 or re.search(r"(?:authsig\s*=|data:|blob:|base64,|file://)", decoded)
                    or re.fullmatch(r"[a-z0-9+/=]{128,}", decoded)):
                raise ValueError("Only stable photo references and settings are allowed")
        elif isinstance(node, (float, int)):
            if not math.isfinite(node):
                raise ValueError("Invalid number")
        elif node is not None:
            raise ValueError("Invalid metadata value")

    if not isinstance(value, dict) or set(value) - SECTIONS:
        raise ValueError("Invalid profile sections")
    visit(value)
    if len(json.dumps(value)) > 128_000:
        raise ValueError("Profile is too large")
    for section in ("hero", "calendar", "tasks"):
        if section in value and not isinstance(value[section], dict):
            raise ValueError("Invalid section object")
    calendar = value.get("calendar", {})
    if "default_view" in calendar and calendar["default_view"] not in VIEW_MODES:
        raise ValueError("Invalid calendar default view")
    for section in ("badges", "recurring_dates"):
        if section not in value:
            continue
        entries = value[section]
        if not isinstance(entries, list) or any(not isinstance(item, dict) or not item.get("id") or not item.get("start_date") for item in entries):
            raise ValueError("Invalid date entry")
        if len({item["id"] for item in entries if isinstance(item["id"], str)}) != len(entries):
            raise ValueError("Date entries must have unique IDs")
    months = value.get("hero", {}).get("months", {})
    if not isinstance(months, dict) or any(k not in {str(i) for i in range(1, 13)} for k in months):
        raise ValueError("Invalid month photo assignments")
    for photos in months.values():
        if not isinstance(photos, list) or any(not isinstance(photo, dict) or not photo.get("source") or not isinstance(photo.get("id"), str) for photo in photos):
            raise ValueError("Invalid month photo")
        if len({photo["id"] for photo in photos}) != len(photos):
            raise ValueError("Month photos must have unique IDs")
    return deepcopy(value)


async def setup_family(hass):
    store = FamilyStore(hass, STORAGE_VERSION, STORAGE_KEY)
    data = await store.async_load() or {"version": 1, "profiles": {}}
    lock = asyncio.Lock()
    listeners = set()

    def snapshot(name):
        saved = data["profiles"].get(name, {"revision": 0, "profile": {}})
        today = dt_util.now()
        display = saved["profile"].get("display", {"follow_current_month": True})
        if display["follow_current_month"]:
            display = {"year": today.year, "month": today.month, "follow_current_month": True}
        profile = {**saved["profile"], "display": display}
        calendar = profile.get("calendar", {})
        if "default_view" in calendar and calendar["default_view"] not in VIEW_MODES:
            profile["calendar"] = {**calendar, "default_view": DEFAULT_VIEW_MODE}
        return {**saved, "profile": profile}

    async def persist(name, revision, profile):
        saved = {"revision": revision + 1, "profile": profile}
        updated = {"version": STORAGE_VERSION, "profiles": {**data["profiles"], name: saved}}
        await store.async_save(updated)
        data.update(updated)
        return snapshot(name)

    def publish(connection, msg, saved):
        connection.send_result(msg["id"], saved)
        for notify in tuple(listeners):
            notify(msg["profile"])

    profile_field = {vol.Required("profile"): vol.Match(r"^family$")}

    @websocket_api.websocket_command({vol.Required("type"): "aurora_calendar/family/get", **profile_field})
    def get(_hass, connection, msg):
        connection.send_result(msg["id"], snapshot(msg["profile"]))

    @websocket_api.websocket_command({vol.Required("type"): "aurora_calendar/family/subscribe", **profile_field})
    def subscribe(_hass, connection, msg):
        def notify(name):
            if name == msg["profile"]:
                connection.send_event(msg["id"], snapshot(name))
        listeners.add(notify)
        connection.subscriptions[msg["id"]] = lambda: listeners.discard(notify)
        connection.send_result(msg["id"])
        notify(msg["profile"])

    @websocket_api.websocket_command({
        vol.Required("type"): "aurora_calendar/family/save", **profile_field,
        vol.Required("revision"): vol.All(int, vol.Range(min=0)),
        vol.Required("data"): dict,
    })
    @websocket_api.async_response
    async def save(_hass, connection, msg):
        if not connection.user.is_admin:
            connection.send_error(msg["id"], "unauthorized", "Administrator access is required")
            return
        try:
            profile = normalize_profile({k: v for k, v in msg["data"].items() if k != "display"})
        except (TypeError, ValueError, OverflowError):
            connection.send_error(msg["id"], "invalid_profile", "The profile contains invalid or unsupported metadata")
            return
        name = msg["profile"]
        async with lock:
            previous = snapshot(name)
            if msg["revision"] != previous["revision"]:
                connection.send_error(msg["id"], "conflict", "The profile changed. Reload before saving.")
                return
            saved = await persist(name, previous["revision"], {**profile, "display": previous["profile"]["display"]})
        publish(connection, msg, saved)

    @websocket_api.websocket_command({
        vol.Required("type"): "aurora_calendar/family/set_display", **profile_field,
        vol.Required("follow_current_month"): bool,
        vol.Optional("year"): vol.All(int, vol.Range(min=1900, max=9999)),
        vol.Optional("month"): vol.All(int, vol.Range(min=1, max=12)),
    })
    @websocket_api.async_response
    async def set_display(_hass, connection, msg):
        if not connection.user.is_admin:
            connection.send_error(msg["id"], "unauthorized", "Administrator access is required")
            return
        follow = msg["follow_current_month"]
        today = dt_util.now()
        year, month = (today.year, today.month) if follow else (msg.get("year"), msg.get("month"))
        if type(year) is not int or type(month) is not int or not (1900 <= year <= 9999 and 1 <= month <= 12):
            connection.send_error(msg["id"], "invalid_display", "Choose a valid year and month")
            return
        name = msg["profile"]
        async with lock:
            previous = snapshot(name)
            display = {"year": year, "month": month, "follow_current_month": follow}
            saved = await persist(name, previous["revision"], {**previous["profile"], "display": display})
        publish(connection, msg, saved)

    for command in (get, save, subscribe, set_display):
        websocket_api.async_register_command(hass, command)
