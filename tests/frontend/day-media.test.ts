import { afterEach, describe, expect, it, vi } from "vitest";
import { AuroraCalendarCardEditor } from "../../src/aurora-calendar-card";
import { AuroraCalendarMonth } from "../../src/calendar-month";
import { AuroraCalendarWeekBox } from "../../src/calendar-week-box";
import { AuroraCalendarTimeGrid } from "../../src/calendar-time";
import { normalizeDayMedia, resolveDayMedia, safeMediaSource, type DayMediaRule } from "../../src/day-media";
import { dayMediaCss } from "../../src/day-media-rendering";
import { eventAppearanceCss } from "../../src/style-rendering";
import { CONFIG_DEFAULTS, type AuroraCalendarConfig, type CalendarEvent } from "../../src/types";

const today = new Date(2026, 11, 5);
const tomorrow = new Date(2026, 11, 6);
const end = new Date(2026, 11, 7);
const birthday: CalendarEvent = {
  id: "birthday", title: "Birthday Recalibration", start: "2026-12-04", end: "2026-12-09",
  all_day: true, person: "Family", calendarEntity: "calendar.birthdays", color: "#a35",
};
const holiday: CalendarEvent = { ...birthday, id: "holiday", title: "Winter Holiday", calendarEntity: "calendar.holidays" };
const badge = (name: string, match: DayMediaRule["match"] = { title: "Birthday" }, priority = 0): DayMediaRule => ({
  name, match, priority, media: { type: "badge", source: `/local/${name}.jpg` },
});
const background = (name: string, priority = 0): DayMediaRule => ({
  name, priority, match: { calendar: "holidays" }, media: { type: "background", source: `/local/${name}.jpg` },
});
const resolved = (rules: DayMediaRule[], day = today, events = [birthday, holiday]) =>
  resolveDayMedia(normalizeDayMedia({ day_media: rules }), day, events, today, end, today);

afterEach(() => {
  document.body.replaceChildren();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe("Day Media rules", () => {
  it("ignores missing, disabled, malformed, or unsafe rules and normalizes priority", () => {
    expect(normalizeDayMedia({}).rules).toEqual([]);
    const state = normalizeDayMedia({ day_media: [
      { ...badge("off"), enabled: false }, null as unknown as DayMediaRule,
      { ...badge("bad"), match: [] as unknown as Record<string, unknown> },
      { ...badge("script"), media: { type: "badge", source: "javascript:alert(1)" } },
      { ...badge("ok"), priority: NaN },
    ] });
    expect(state.rules.map(({ priority, media }) => [priority, media.source])).toEqual([[0, "/local/ok.jpg"]]);
  });

  it("accepts canonical local and HTTPS URLs and rejects unsafe protocols and paths", () => {
    expect(safeMediaSource("/local/media/foo bar.jpg")).toBe("/local/media/foo%20bar.jpg");
    expect(safeMediaSource("https://example.com/ok.jpg")).toBe("https://example.com/ok.jpg");
    for (const source of ["//host/ok.jpg", "http://localhost/a.jpg", "file:///c:/x.jpg", "vbscript:alert(1)",
      "C:\\temp\\photo.jpg", "/local/%2e%2e/other", "/local/x%2fy.jpg", "https://user:pass@example.net/a",
      "https:\n//example.net/x", "data:image/png;base64,AAAA"]) expect(safeMediaSource(source)).toBeUndefined();
  });

  it("clamps badge settings and normalizes choices", () => {
    const rule: DayMediaRule = { match: {}, media: {
      type: "badge", source: "/local/a.jpg", size: 90, opacity: 2, border_width: -1, offset_x: -30,
      offset_y: 30, position: "middle" as "top_right", shape: "triangle" as "circle", object_fit: "fill" as "cover",
    } };
    const state = normalizeDayMedia({ day_media: [rule], day_media_max_badges: 100, day_media_badge_gap: -5 });
    expect(state).toMatchObject({ maxBadges: 5, badgeGap: 0, rules: [{ media: {
      size: 64, border_width: 0, opacity: 1, offset_x: -20, offset_y: 20,
      position: "top_right", shape: "circle", object_fit: "cover",
    } }] });
    expect(normalizeDayMedia({ day_media_max_badges: 0 }).maxBadges).toBe(1);
    expect(normalizeDayMedia({ day_media: [badge("default")], day_media_badge_size: 36 }).rules[0].media.size).toBe(36);
  });

  it("reuses recursive event and day rules and resolves a rule once per day", () => {
    const rules = [
      badge("title"), badge("calendar", { calendar: { exact: "CALENDAR.HOLIDAYS" } }),
      badge("logic", { all: [{ weekend: true }, { any: [{ title: "birthday" }, { title: "anniversary" }] }, { not: { calendar: "holidays" } }] }),
    ];
    expect(resolved(rules, today, [birthday, birthday, holiday]).badges.map((media) => media.source))
      .toEqual(["/local/title.jpg", "/local/calendar.jpg", "/local/logic.jpg"]);
    expect(resolved(rules, today, [holiday]).badges.map((media) => media.source)).toEqual(["/local/calendar.jpg"]);
    expect(resolved([badge("day", { has_event: { title: "Birth" }, day_of_week: "Saturday" })]).badges).toHaveLength(1);
    expect(resolved([badge("day", { no_event: true })], today, []).badges).toHaveLength(1);
  });

  it("orders badges, enforces the cap and leaves the source configuration untouched", () => {
    const rules = [badge("one", undefined, 0), badge("two", undefined, 1), badge("three", undefined, 20), badge("four", undefined, 3)];
    const before = JSON.stringify(rules);
    expect(resolved(rules).badges.map((item) => item.source)).toEqual(["/local/three.jpg", "/local/four.jpg", "/local/two.jpg"]);
    expect(JSON.stringify(rules)).toBe(before);
  });

  it("chooses the highest background priority with later ties and safe defaults", () => {
    const winner: DayMediaRule = { ...background("last", 5), media: {
      type: "background", render_mode: "fill", source: "/local/last.jpg", blend_mode: "unsafe" as "normal", repeat: "repeat-x",
    } };
    expect(resolved([background("first", 5), background("low", 3), winner]).background).toMatchObject({
      source: "/local/last.jpg", render_mode: "fill", opacity: 0.08, blend_mode: "normal",
      repeat: "repeat-x", position: "center", object_fit: "cover", size: "cover",
    });
    const opaque: DayMediaRule = { ...winner, media: { ...winner.media, opacity: 9 } };
    expect(resolved([opaque]).background?.opacity).toBe(1);
    expect(resolved([{ ...winner, media: { ...winner.media, opacity: -1 } }]).background?.opacity).toBe(0);
  });

  it("defaults to a contained bottom-right watermark with subtle opacity", () => {
    const rule = background("default-mode");
    const defaults = { render_mode: "watermark", opacity: 0.07, scale: 50, object_fit: "contain",
      size: "contain", repeat: "no-repeat", position: "bottom_right", blend_mode: "normal" };
    expect(resolved([rule]).background).toMatchObject(defaults);
    expect(resolved([{ ...rule, media: { ...rule.media, render_mode: "invalid" } } as DayMediaRule]).background)
      .toMatchObject(defaults);
  });

  it("preserves the requested watermark opacity while normalizing other settings", () => {
    const rule: DayMediaRule = { ...background("corner"), media: {
      type: "background", source: "/local/corner.jpg", render_mode: "watermark", position: "top_left",
      scale: 100, opacity: 1, object_fit: "cover", size: "auto", repeat: "repeat", blend_mode: "multiply",
    } };
    expect(resolved([rule]).background).toMatchObject({
      render_mode: "watermark", position: "top_left", size: "cover", scale: 90, opacity: 1,
      repeat: "no-repeat", blend_mode: "multiply",
    });
    const state = normalizeDayMedia({ day_media: [{ ...rule, media: { ...rule.media, scale: 1, opacity: undefined } } as DayMediaRule],
      day_media_background_opacity: 0.12 });
    expect(state.rules[0].media).toMatchObject({ scale: 20, opacity: 0.12 });
  });

  it("compares repeated and first-day watermark coverage over the same vacation span", () => {
    const days = Array.from({ length: 5 }, (_, i) => new Date(2026, 11, i + 4));
    const compare = (span_mode: "all_days" | "first_day", opacity: number) => {
      const config = normalizeDayMedia({ day_media: [{
        match: { title: "Winter Holiday" },
        media: { type: "background", render_mode: "watermark", source: "/local/aurora-fixtures/vacation.jpg",
          scale: 50, opacity, span_mode },
      }] });
      return days.map((day) => resolveDayMedia(config, day, [holiday], days[0], days[4], today).background?.opacity);
    };
    expect(compare("all_days", 0.04)).toEqual([0.04, 0.04, 0.04, 0.04, 0.04]);
    expect(compare("first_day", 0.06)).toEqual([0.06, undefined, undefined, undefined, undefined]);
  });

  it("uses the first and last visible dates of multi-day events", () => {
    const rules = (["all_days", "first_day", "last_day"] as const).map((span_mode): DayMediaRule => ({
      match: { title: "Birthday" }, media: { type: "badge", source: `/local/${span_mode}.jpg`, span_mode },
    }));
    const sources = (day: Date) => resolved(rules, day).badges.map((item) => item.source);
    expect(sources(today)).toEqual(["/local/all_days.jpg", "/local/first_day.jpg"]);
    expect(sources(tomorrow)).toEqual(["/local/all_days.jpg"]);
    expect(sources(end)).toEqual(["/local/all_days.jpg", "/local/last_day.jpg"]);
    const exclusiveEnd = new Date(2026, 11, 9);
    const result = resolveDayMedia(normalizeDayMedia({ day_media: rules }), new Date(2026, 11, 8), [birthday], today, exclusiveEnd);
    expect(result.badges.map((item) => item.source)).toEqual(["/local/all_days.jpg", "/local/last_day.jpg"]);
  });
});

const config: AuroraCalendarConfig = {
  ...CONFIG_DEFAULTS, type: "custom:aurora-calendar-card", integration: "aurora_dev_fixture",
  wrap_event_titles: true, event_font_size: 18, event_font_min_size: 14, event_font_auto_fit: true,
  event_font_unbounded_below_width: 900,
  event_styles: [{ match: { title: "Recalibration" }, style: { background_color: "#123456" } }],
  day_styles: [{ match: { today: true }, style: { background_color: "#abc", border_width: 2 } }],
  day_media: [badge("portrait"), badge("second"), background("holiday")],
};

it.each(["Month", "Biweek"])("renders layered media and separate badge space in %s", async (view) => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(today);
  let resize: ResizeObserverCallback;
  const observer = { observe() {}, unobserve() {}, disconnect() {} };
  vi.stubGlobal("ResizeObserver", class {
    constructor(callback: ResizeObserverCallback) { resize = callback; }
    observe() {}
    unobserve() {}
    disconnect() {}
  });
  const context = {
    font: "",
    measureText(word: string) {
      return { width: word.length * Number(this.font.match(/(\d+)px/)?.[1]) / 2 };
    },
  };
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(context as unknown as CanvasRenderingContext2D);
  const calendar = new AuroraCalendarMonth();
  calendar.config = config;
  calendar.events = [birthday, holiday];
  calendar.start = today;
  calendar.end = view === "Biweek" ? new Date(2026, 11, 18) : today;
  calendar.currentMonth = 11;
  calendar.currentYear = 2026;
  document.body.append(calendar);
  await calendar.updateComplete;
  const cell = calendar.shadowRoot!.querySelector<HTMLElement>(".cell.today")!;
  const backdrop = cell.querySelector(".day-media-background")!;
  const image = backdrop.querySelector<HTMLImageElement>(".day-media-watermark")!;
  expect(backdrop.parentElement).toBe(cell);
  expect(backdrop.closest(".events-wrap, .events-scroll, .all-day-stack")).toBeNull();
  expect(backdrop.getAttribute("data-mode")).toBe("watermark");
  expect(image.style.getPropertyValue("--day-media-scale")).toBe("50%");
  expect(image.style.objectFit).toBe("contain");
  expect(image.style.objectPosition).toBe("100% 100%");
  expect(image.style.transform).toBe("translate(-100%, -100%)");
  expect(image.hidden).toBe(false);
  const photos = cell.querySelectorAll<HTMLImageElement>(".day-media-badge");
  expect(photos).toHaveLength(2);
  expect(photos[0].parentElement?.style.gap).toBe("4px");
  expect(photos[0].closest(".day-meta")).not.toBeNull();
  expect(photos[0].closest(".events-wrap")).toBeNull();
  photos[0].dispatchEvent(new Event("error"));
  expect(photos[0].hidden).toBe(true);
  expect(photos[1].hidden).toBe(false);
  expect(cell.querySelector(".day-num.circle")).not.toBeNull();
  expect(cell.style.getPropertyValue("--aurora-day-border-width")).toBe("2px");
  const title = cell.querySelector<HTMLElement>('[data-event-title="Birthday Recalibration"]')!;
  expect(title.closest<HTMLElement>(".aurora-event-chip")!.style.getPropertyValue("--aurora-chip-bg")).toBe("#123456");
  Object.defineProperty(title, "clientWidth", { value: 70 });
  const cells = calendar.shadowRoot!.querySelector(".cells")!;
  const layout = async (width: number) => {
    resize([{ target: cells, contentRect: { width } } as ResizeObserverEntry], observer);
    await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
    return title.style.getPropertyValue("--aurora-fitted-title-size");
  };
  expect(await layout(900)).toBe("14px");
  expect(await layout(899)).toBe("10px");
  expect(await layout(900)).toBe("14px");
  expect(cell.querySelector(".day-media-background")).toBe(backdrop);
  expect(cell.querySelectorAll(".day-media-background")).toHaveLength(1);
  expect(image.hidden).toBe(false);
  expect((backdrop as HTMLElement).style.opacity).toBe("0.07");
  expect(image.style.left).toBe("100%");
  expect(image.style.top).toBe("100%");
  expect(cell.querySelectorAll(".day-media-badge")).toHaveLength(2);
  expect(dayMediaCss.cssText).toContain("clamp(min(12px, 100%), var(--day-media-scale), 100%)");
  expect(AuroraCalendarMonth.styles.cssText).toContain("grid-auto-rows: 1fr");
  expect(dayMediaCss.cssText).toMatch(/\.cell > \.day-media-background\s*\{[^}]*position: absolute;[^}]*inset: 0;[^}]*z-index: 0[^}]*overflow: hidden/);
  expect(dayMediaCss.cssText).toMatch(/has-day-media::before\s*\{[^}]*z-index: 1/);
  expect(eventAppearanceCss.cssText).toMatch(/word-break: normal;\s*overflow-wrap: normal;/);
});

it("keeps one date-owned watermark as events change and hides only a failed source", async () => {
  const calendar = new AuroraCalendarMonth();
  calendar.config = { ...config, day_media: [{
    match: { day_of_week: "Saturday" }, media: { type: "background", source: "/local/saturday.jpg" },
  }] };
  calendar.start = calendar.end = today;
  calendar.currentMonth = 11;
  calendar.currentYear = 2026;
  document.body.append(calendar);
  await calendar.updateComplete;
  const cell = calendar.shadowRoot!.querySelector(".cell")!;
  const layer = cell.querySelector(".day-media-background")!;
  const image = layer.querySelector<HTMLImageElement>("img")!;
  for (const events of [[birthday], [birthday, holiday], []]) {
    calendar.events = events;
    await calendar.updateComplete;
    expect(cell.querySelectorAll(".day-media-background")).toHaveLength(1);
    expect(layer.parentElement).toBe(cell);
    expect(layer.querySelector("img")).toBe(image);
    expect(image.hidden).toBe(false);
  }
  image.dispatchEvent(new Event("error"));
  expect(image.hidden).toBe(true);
  calendar.events = [holiday];
  await calendar.updateComplete;
  expect(layer.querySelector("img")).toBe(image);
  expect(image.hidden).toBe(true);
});

it("keeps the December 22 birthday when a managed badge photo is empty, invalid, or cleared", async () => {
  const calendar = new AuroraCalendarMonth();
  const date = new Date(2026, 11, 22);
  const source = "media-source://image_upload/stock";
  const entry = { id: "dec22", start_date: "2026-12-22", recurrence: "none" as const };
  calendar.config = { ...config, day_media: [{ match: { title: "Birthday" },
    media: { type: "badge", source: "/local/aurora-fixtures/birthday-1.jpg" } }] };
  calendar.start = calendar.end = date;
  calendar.currentMonth = 11;
  calendar.currentYear = 2026;
  calendar.events = [{ ...birthday, start: "2026-12-22", end: "2026-12-23" }];
  calendar.hass = { callWS: async () => ({ url: "/api/image/serve/test/original" }) } as typeof calendar.hass;
  document.body.append(calendar);
  for (const [reference, expected] of [[undefined, 0], ["javascript:invalid", 0], [source, 1], [undefined, 0]] as const) {
    calendar.family = { badges: [{ ...entry, photo: reference ? { id: "photo", source: reference } : undefined }] };
    await calendar.updateComplete;
    await new Promise<void>((resolve) => setTimeout(resolve, 0));
    const root = calendar.shadowRoot!;
    expect(root.querySelectorAll(".day-media-badge")).toHaveLength(expected);
    expect(root.querySelectorAll(".day-media-badges")).toHaveLength(expected);
    expect(root.querySelector('[data-event-title="Birthday Recalibration"]')).not.toBeNull();
  }
});

it("keeps explicitly configured day badges on a family-managed date", () => {
  const ordinary = badge("custom", { title: "Birthday" });
  const demo: DayMediaRule = { match: ordinary.match, media: { type: "badge", source: "/local/aurora-fixtures/birthday.jpg" } };
  const result = resolveDayMedia(normalizeDayMedia({ day_media: [demo, ordinary] }), today, [birthday], today, today, today, true);
  expect(result.badges.map((item) => item.source)).toEqual(["/local/custom.jpg"]);
});

it("retains exact managed full background opacity and a centered cover image for past and future dates", async () => {
  const calendar = new AuroraCalendarMonth();
  calendar.config = config;
  calendar.hass = { callWS: async () => ({ url: "/api/image/serve/test/original" }) } as typeof calendar.hass;
  document.body.append(calendar);
  for (const date of ["2026-12-11", "2026-12-22"]) {
    calendar.start = calendar.end = new Date(date + "T00:00:00");
    for (const opacity of [0, 0.05, 0.2, 0.5, 1, 0.37]) {
      const rule = { id: "fill", start_date: date, recurrence: "none" as const, photo_mode: "fill" as const,
        photo_opacity: opacity, photo: { id: "stock", source: "media-source://image_upload/stock" } };
      calendar.family = { recurring_dates: [rule] };
      await calendar.updateComplete;
      await new Promise<void>((resolve) => setTimeout(resolve, 0));
      const root = calendar.shadowRoot!;
      const layer = root.querySelector<HTMLElement>(".day-media-background")!;
      const image = layer.querySelector<HTMLImageElement>(".day-media-full-image")!;
      expect(layer.parentElement?.classList.contains("cell")).toBe(true);
      expect(layer.style.opacity).toBe(String(opacity));
      expect(image.style.objectFit).toBe("cover");
      expect(image.style.objectPosition).toBe("50% 50%");
      expect(rule.photo_opacity).toBe(opacity);
    }
  }
});

it.each(["Week", "Today", "Next 7 Days"] as const)("keeps %s compatible with configured media", async (mode) => {
  const calendar = mode === "Week" ? new AuroraCalendarWeekBox() : new AuroraCalendarTimeGrid();
  if (calendar instanceof AuroraCalendarTimeGrid && mode !== "Week") calendar.viewMode = mode;
  calendar.config = config;
  calendar.days = [today];
  calendar.events = [birthday, holiday];
  document.body.append(calendar);
  await calendar.updateComplete;
  expect(calendar.shadowRoot?.querySelector("[data-event-title]")).not.toBeNull();
  expect(calendar.shadowRoot?.querySelector(".day-media-badge")).toBeNull();
});

it("adds a rule from the visual editor without changing existing rules", async () => {
  const editor = new AuroraCalendarCardEditor();
  editor.setConfig(config);
  document.body.append(editor);
  await editor.updateComplete;
  const changes = vi.fn();
  editor.addEventListener("config-changed", changes);
  Array.from(editor.shadowRoot!.querySelectorAll("button"))
    .find((button) => button.textContent?.trim() === "Add Day Media rule")!.click();
  const updated = changes.mock.calls[0][0].detail.config;
  expect(updated.day_media).toHaveLength(4);
  expect(updated.day_media.slice(0, 3)).toEqual(config.day_media);
  expect(updated.event_styles).toEqual(config.event_styles);
});
