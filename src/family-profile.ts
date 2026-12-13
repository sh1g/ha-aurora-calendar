import type { ReactiveController, ReactiveControllerHost } from "lit";
import type { AuroraCalendarConfig, CalendarEvent, HomeAssistant, ViewMode } from "./types.js";
import { safeMediaSource, type Background, type DayMediaRule } from "./day-media.js";
import type { EventMatch } from "./style-rules.js";
import { dateKey } from "./utils.js";
import { heroPeriod } from "./family-hero.js";

export type Photo = { id: string; source: string; position_x?: number; position_y?: number; label?: string };
export type Recurrence = "none" | "weekly" | "monthly" | "yearly";
export type DateEntry = {
  id: string; start_date: string; recurrence: Recurrence; title?: string; name?: string; enabled?: boolean;
  photo?: Photo; size?: number; shape?: "circle" | "rounded" | "square";
  position?: "top_right" | "top_left" | "bottom_right" | "bottom_left"; priority?: number;
  color?: string; icon?: string; display_mode?: "event" | "day_accent"; photo_mode?: "badge" | "watermark" | "fill";
  photo_opacity?: number; photo_scale?: number; photo_position?: Background["position"]; photo_fit?: Background["object_fit"];
};
export const FAMILY_EVENT_DEFAULTS = {
  event_font_size: 18,
  event_font_min_size: 12,
  event_font_auto_fit: true,
};

export type FamilyCalendar = Partial<AuroraCalendarConfig> & {
  sources?: { entity: string; enabled?: boolean; label?: string; color?: string }[];
  default_view?: ViewMode;
};
export type FamilyProfile = {
  display?: DisplayPeriod;
  hero?: { months?: Record<string, Photo[]>; fallback?: Photo; slideshow_enabled?: boolean; slideshow_interval_seconds?: number;
    overrides?: { id: string; name: string; enabled?: boolean; priority?: number; match: EventMatch; photo?: Photo }[] };
  badges?: DateEntry[];
  recurring_dates?: DateEntry[];
  calendar?: FamilyCalendar;
  tasks?: { columns?: { name: string; entity: string; icon?: string; max_items?: number | "auto" }[]; show_counts?: boolean; show_due?: boolean };
};
export type DisplayPeriod = { year: number; month: number; follow_current_month: boolean };

export function displayedMonth(display?: DisplayPeriod, now = new Date(), zone?: string): DisplayPeriod {
  if (display && !display.follow_current_month) return display;
  try {
    const parts = new Intl.DateTimeFormat("en-US", { year: "numeric", month: "numeric", timeZone: zone }).formatToParts(now);
    const year = Number(parts.find((part) => part.type === "year")?.value);
    const month = Number(parts.find((part) => part.type === "month")?.value);
    return { year, month, follow_current_month: true };
  } catch {
    return { year: now.getFullYear(), month: now.getMonth() + 1, follow_current_month: true };
  }
}

export function stepDisplay(period: DisplayPeriod, direction: number): DisplayPeriod {
  const date = new Date(Date.UTC(period.year, period.month - 1 + direction, 1));
  return { year: date.getUTCFullYear(), month: date.getUTCMonth() + 1, follow_current_month: false };
}

export class FamilyDisplayClock implements ReactiveController {
  private timer?: ReturnType<typeof setTimeout>;
  private zone?: string;
  constructor(private host: ReactiveControllerHost & { hass?: HomeAssistant }, private active: () => boolean) {
    host.addController(this);
  }
  hostUpdated() {
    const zone = this.host.hass?.config?.time_zone;
    if (!this.active()) { this.hostDisconnected(); return; }
    if (this.timer !== undefined && zone === this.zone) return;
    this.hostDisconnected();
    this.zone = zone;
    const now = new Date();
    this.timer = setTimeout(() => {
      this.timer = undefined;
      this.host.requestUpdate();
    }, heroPeriod(now, 0, zone).nextDay.getTime() - now.getTime() + 50);
  }
  hostDisconnected() { clearTimeout(this.timer); this.timer = undefined; }
}
export type FamilySnapshot = { revision: number; profile: FamilyProfile };
export const familyRequest = (action: string, profile: string) => ({ type: `aurora_calendar/family/${action}`, profile });

export class FamilySubscription implements ReactiveController {
  private key?: string;
  private connection?: HomeAssistant["connection"];
  private generation = 0;
  private stop?: () => void;
  constructor(private host: ReactiveControllerHost & { hass?: HomeAssistant }, private name: () => string | undefined,
    private received: (snapshot: FamilySnapshot) => void, private failed?: () => void) { host.addController(this); }
  hostConnected() { this.hostUpdated(); }
  hostDisconnected() {
    this.generation++;
    this.stop?.();
    this.stop = undefined;
    this.key = undefined;
  }
  hostUpdated() {
    const name = this.name();
    const hass = this.host.hass;
    if (!name || !hass) { if (this.key) this.hostDisconnected(); return; }
    if (this.key === name && this.connection === hass.connection) return;
    this.hostDisconnected();
    this.key = name;
    this.connection = hass.connection;
    const generation = this.generation;
    const receive = (snapshot: FamilySnapshot) => { if (generation === this.generation) this.received(snapshot); };
    const fail = () => { if (generation === this.generation) this.failed?.(); };
    if (hass.connection?.subscribeMessage) {
      void hass.connection.subscribeMessage<FamilySnapshot>(receive, familyRequest("subscribe", name)).then((stop) => {
        if (generation === this.generation) this.stop = stop; else stop();
      }).catch(fail);
    } else void hass.callWS<FamilySnapshot>(familyRequest("get", name)).then(receive).catch(fail);
  }
}

export function occursOn(entry: DateEntry, day: Date): boolean {
  if (entry.enabled === false || !/^\d{4}-\d{2}-\d{2}$/.test(entry.start_date)) return false;
  const key = dateKey(day);
  if (key < entry.start_date) return false;
  const elapsed = (Date.parse(key) - Date.parse(entry.start_date)) / 86_400_000;
  switch (entry.recurrence) {
    case "weekly": return elapsed % 7 === 0;
    case "monthly": return key.slice(-2) === entry.start_date.slice(-2);
    case "yearly": return key.slice(5) === entry.start_date.slice(5);
    default: return key === entry.start_date;
  }
}

export function familyEvents(entries: DateEntry[], start: Date, end: Date): CalendarEvent[] {
  const events: CalendarEvent[] = [];
  for (const day = new Date(start); day <= end; day.setDate(day.getDate() + 1)) {
    for (const rule of entries) {
      if (rule.display_mode === "day_accent" || !occursOn(rule, day)) continue;
      const next = new Date(day); next.setDate(next.getDate() + 1);
      events.push({ id: `family:${rule.id}:${dateKey(day)}`, title: rule.title || "Special date", start: dateKey(day),
        end: dateKey(next), all_day: true, calendarEntity: "calendar.aurora_family", person: "Aurora Family",
        color: rule.color || "#a9634b", appearanceIcon: rule.icon });
    }
  }
  return events;
}

export function familyMedia(profile: FamilyProfile | undefined, day: Date): DayMediaRule[] {
  return [...(profile?.badges ?? []), ...(profile?.recurring_dates ?? [])].flatMap((rule): DayMediaRule[] => {
    const source = safeMediaSource(rule.photo?.source);
    if (!source || !occursOn(rule, day)) return [];
    const fill = rule.photo_mode === "fill";
    const media: DayMediaRule["media"] = fill || rule.photo_mode === "watermark"
      ? { type: "background", source, render_mode: fill ? "fill" : "watermark", opacity: rule.photo_opacity,
        scale: rule.photo_scale, position: rule.photo_position, object_fit: rule.photo_fit,
        focal_x: fill ? rule.photo?.position_x ?? 50 : undefined, focal_y: fill ? rule.photo?.position_y ?? 50 : undefined }
      : { type: "badge", source, shape: rule.shape, position: rule.position, size: rule.size, opacity: rule.photo_opacity };
    return [{ match: {}, priority: rule.priority, media }];
  });
}

export function hasManagedDayMedia(profile: FamilyProfile | undefined, day: Date): boolean {
  return [...(profile?.badges ?? []), ...(profile?.recurring_dates ?? [])]
    .some((rule) => occursOn(rule, day));
}
