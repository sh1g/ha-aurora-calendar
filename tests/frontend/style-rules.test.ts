import { afterEach, describe, expect, it, vi } from "vitest";
import { AuroraCalendarCardEditor } from "../../src/aurora-calendar-card";
import { AuroraCalendarMonth } from "../../src/calendar-month";
import { AuroraCalendarTimeGrid } from "../../src/calendar-time";
import { AuroraCalendarWeekBox } from "../../src/calendar-week-box";
import { fitTitleSize, titleFitMinimum } from "../../src/event-title-fit";
import { dayCellStyle, eventAppearanceCss } from "../../src/style-rendering";
import {
  matchesDay, matchesEvent, resolveDayStyle, resolveEventStyle, sanitizeDayStyle, sanitizeEventStyle,
} from "../../src/style-rules";
import { CONFIG_DEFAULTS, type AuroraCalendarConfig, type CalendarEvent } from "../../src/types";
import { normalizeTypography } from "../../src/typography";

const saturday = new Date(2026, 11, 5);
const now = new Date(2026, 11, 5, 8);
const timed: CalendarEvent = {
  id: "timed", title: "Minimum Day Appointment", description: "Bring paperwork", location: "Campus",
  start: new Date(2026, 11, 5, 10).toISOString(), end: new Date(2026, 11, 5, 12).toISOString(),
  all_day: false, person: "Kids", color: "#fb0", calendarEntity: "calendar.kids",
};
const allDay = {
  ...timed, id: "all-day", title: "Birthday - Aurora Test", start: "2026-12-05", end: "2026-12-06", all_day: true,
};

describe("shared style rules", () => {
  it("matches text, calendar, all-day and past with recursive logic", () => {
    expect(matchesEvent({ title: "minimum", description: { contains: "PAPER" }, location: { exact: "campus" } }, timed, now)).toBe(true);
    expect(matchesEvent({ calendar: { exact: "CALENDAR.KIDS" }, title: { regex: "^minimum day" } }, timed, now)).toBe(true);
    expect(matchesEvent({ title: { exact: "Minimum" } }, timed, now)).toBe(false);
    expect(matchesEvent({ all: [{ all_day: true }, { any: [{ title: "Birthday" }, { title: "Anniversary" }] }], not: { past: true } }, allDay, now)).toBe(true);
    expect(matchesEvent({ past: true }, allDay, new Date(2026, 11, 6))).toBe(true);
    expect(matchesEvent({ title: { regex: "[" } }, timed)).toBe(false);
    expect(matchesEvent({ not: { title: { regex: "[" } } }, timed)).toBe(false);
    const cycle = { not: {} };
    cycle.not = cycle;
    expect(matchesEvent(cycle, timed)).toBe(false);
  });

  it("matches day flags, weekday names and nested event rules", () => {
    expect(matchesDay({ today: true, weekend: true, day_of_week: ["Sat", 0], has_event: true }, saturday, [allDay], now)).toBe(true);
    expect(matchesDay({ has_event: { calendar: "kids", any: [{ title: "Birthday" }, { title: "Anniversary" }] } }, saturday, [allDay], now)).toBe(true);
    expect(matchesDay({ has_event: { title: "missing" } }, saturday, [allDay], now)).toBe(false);
    expect(matchesDay({ no_event: { title: "missing" } }, saturday, [allDay], now)).toBe(true);
    expect(matchesDay({ no_event: true }, saturday, [], now)).toBe(true);
    expect(matchesDay({ weekday: true, future: true, day_of_week: "Monday" }, new Date(2026, 11, 7), [], now)).toBe(true);
    expect(matchesDay({ past: true, day_of_week: 5 }, new Date(2026, 11, 4), [], now)).toBe(true);
  });

  it("resolves per property, with highest priority and earlier ties", () => {
    expect(resolveEventStyle([
      { match: {}, style: { color: "#111", border_radius: 8, hide: true } },
      { priority: 10, match: {}, style: { background_color: "#222", hide: false } },
      { priority: 10, match: {}, style: { background_color: "#333", opacity: 0 } },
    ], timed, now)).toEqual({ background_color: "#222", border_radius: 8, opacity: 0, hide: false });
    expect(resolveDayStyle([
      { match: { weekend: true }, style: { background_color: "#ccc", background_opacity: 0.25 } },
      { priority: 100, match: { today: true }, style: { background_color: "#0af", border_width: 2 } },
    ], saturday, [], now)).toEqual({ background_color: "#0af", background_opacity: 0.25, border_width: 2 });
    expect(dayCellStyle({ background_color: "auto" }, "#abc")["--aurora-day-tint"]).toBe("color-mix(in srgb, #abc 12%, transparent)");
  });

  it("validates colors, clamps numbers and rejects injected values", () => {
    expect(sanitizeEventStyle({
      background_color: "var(--test-color)", font_color: "#aabbccdd", border_color: "rgb(1, 2, 3)",
      opacity: 4, border_width: 9, border_radius: -1, icon: "mdi:school",
    })).toMatchObject({
      background_color: "var(--test-color)", font_color: "#aabbccdd", border_color: "rgb(1, 2, 3)",
      opacity: 1, border_width: 8, border_radius: 0, icon: "mdi:school",
    });
    for (const unsafe of ["javascript:alert(1)", "url(x)", "expression(x)", "<script", "</style", "var(--x);color:red"]) {
      expect(sanitizeEventStyle({ background_color: unsafe, icon: unsafe })).toEqual({});
      expect(sanitizeDayStyle({ background_color: unsafe })).toEqual({});
    }
    expect(sanitizeEventStyle({ icon: "fab:school", opacity: "1; display:none" })).toEqual({});
    expect(sanitizeDayStyle({ opacity: -2, background_opacity: 2, border_width: 10 }))
      .toEqual({ opacity: 0, background_opacity: 1, border_width: 8 });
  });
});

const config: AuroraCalendarConfig = {
  ...CONFIG_DEFAULTS, type: "custom:aurora-calendar-card", integration: "aurora_dev_fixture",
  wrap_event_titles: true, event_font_size: 18, event_font_weight: 600,
  event_styles: [
    { match: { title: "Appointment" }, style: { background_color: "#123456", hide_time: true, icon: "mdi:school", icon_position: "corner" } },
    { match: { title: "Birthday" }, style: { background_color: "#abcdef", icon: "mdi:cake-variant", font_size: 20 } },
    { match: { title: "Hidden" }, style: { hide: true } },
  ],
  day_styles: [
    { match: { weekend: true }, style: { background_color: "#ddd", background_opacity: 0.1 } },
    { priority: 100, match: { today: true }, style: { background_color: "#0af", border_color: "#abc", border_width: 2 } },
  ],
};

afterEach(() => {
  document.body.replaceChildren();
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("adaptive event titles", () => {
  it("normalizes the breakpoint and switches at the calendar layout width", () => {
    expect(CONFIG_DEFAULTS.event_font_unbounded_below_width).toBe(0);
    for (const [input, expected] of [[900, 900], ["900", 900], [-20, 0], [NaN, 0], ["invalid", 0], [5000, 4000]]) {
      expect(normalizeTypography({ ...CONFIG_DEFAULTS, event_font_unbounded_below_width: input as number })
        .event_font_unbounded_below_width).toBe(expected);
    }
    expect(titleFitMinimum(14, 18, 0, 1000)).toBe(14);
    expect(titleFitMinimum(14, 18, 0, 500)).toBe(14);
    expect(titleFitMinimum(14, 18, 900, 1000)).toBe(14);
    expect(titleFitMinimum(14, 18, 900, 900)).toBe(14);
    expect(titleFitMinimum(14, 18, 900, 899)).toBe(1);
    expect(titleFitMinimum(14, 12, 900, 1000)).toBe(12);
    expect(titleFitMinimum(14, 18, 900, 0)).toBe(14);
  });

  it("normalizes opt-in settings and bounds the minimum", () => {
    expect(CONFIG_DEFAULTS).toMatchObject({ event_font_auto_fit: false, event_font_min_size: 14 });
    expect(normalizeTypography({ ...CONFIG_DEFAULTS, event_font_size: 12, event_font_min_size: 20 }).event_font_min_size).toBe(12);
    expect(normalizeTypography({ ...CONFIG_DEFAULTS, event_font_min_size: NaN }).event_font_min_size).toBe(14);
    expect(normalizeTypography({ ...CONFIG_DEFAULTS, event_font_min_size: 5 }).event_font_min_size).toBe(10);
  });

  it("fits intact words and respects the floor, ceiling, and inline icon width", () => {
    const measure = (word: string, size: number) => word.length * size / 2;
    expect(fitTitleSize("Windshield Replacement", 105, 14, 18, false, measure)).toBe(18);
    expect(fitTitleSize("Windshield Replacement", 94, 14, 18, false, measure)).toBe(17);
    expect(fitTitleSize("Windshield Replacement", 82, 14, 18, false, measure)).toBe(14);
    expect(fitTitleSize("Appointment Day", 100, 14, 18, false, measure)).toBe(18);
    expect(fitTitleSize("Appointment Day", 100, 14, 18, true, measure)).toBe(14);
    expect(fitTitleSize("extremelylongunbreakabletoken", 30, 14, 18, false, measure)).toBe(14);
    expect(fitTitleSize("extremelylongunbreakabletoken", 2, 1, 18, false, measure)).toBe(1);
  });

  it("wraps at normal boundaries and clips a token that still overflows at the minimum", () => {
    expect(eventAppearanceCss.cssText).toMatch(/white-space: normal;\s*word-break: normal;\s*overflow-wrap: normal;\s*hyphens: none;\s*overflow: hidden;/);
    expect(eventAppearanceCss.cssText).not.toMatch(/overflow-wrap:\s*anywhere|word-break:\s*break-all/);
  });
});

it.each([
  ["Month/Biweek", AuroraCalendarMonth, ".cells"],
  ["Week", AuroraCalendarWeekBox, ".week-box-grid"],
  ["Today/Next 7 Days", AuroraCalendarTimeGrid, ".tg-cols"],
] as const)("renders and refits styled timed and all-day titles in %s", async (_name, Component, layoutSelector) => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(now);
  class MockResizeObserver {
    static instances: MockResizeObserver[] = [];
    readonly targets = new Set<Element>();
    readonly disconnect = vi.fn(() => this.targets.clear());
    constructor(private callback: ResizeObserverCallback) { MockResizeObserver.instances.push(this); }
    observe(target: Element) { this.targets.add(target); }
    unobserve(target: Element) { this.targets.delete(target); }
    resize(target: Element, width: number) {
      this.callback([{ target, contentRect: { width } } as ResizeObserverEntry], this);
    }
  }
  vi.stubGlobal("ResizeObserver", MockResizeObserver);
  let chipWidth = 28;
  const occupiedWidth = 27;
  const widthRead = vi.fn(() => chipWidth - occupiedWidth);
  const canvas = {
    font: "",
    measureText(word: string) {
      return { width: word.length * Number(this.font.match(/(\d+)px/)?.[1]) / 2 };
    },
  };
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(canvas as unknown as CanvasRenderingContext2D);
  const nextFrame = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
  const element = new Component();
  element.config = { ...config, event_font_auto_fit: true };
  element.events = [
    allDay, timed, { ...timed, id: "plain", title: "Plain timed event" },
    { ...timed, id: "hidden", title: "Hidden event" },
  ];
  if (element instanceof AuroraCalendarMonth) {
    element.start = element.end = saturday;
    element.currentMonth = 11;
    element.currentYear = 2026;
  } else {
    element.days = [saturday];
    if (element instanceof AuroraCalendarTimeGrid) element.viewMode = "Today";
  }
  document.body.append(element);
  await element.updateComplete;
  const root = element.shadowRoot!;
  const observer = MockResizeObserver.instances.find((candidate) => candidate.targets.has(element))!;
  const layout = root.querySelector(layoutSelector)!;
  expect(observer.targets.has(layout)).toBe(true);
  const chips = Array.from(root.querySelectorAll<HTMLElement>(".aurora-event-chip"));
  const appointment = chips.find((chip) => chip.querySelector("ha-icon.corner"))!;
  const birthday = chips.find((chip) => chip.querySelector("ha-icon.before-title"))!;
  expect(chips).toHaveLength(3);
  expect(appointment, chips.map((chip) => chip.outerHTML).join("\n")).toBeDefined();
  expect(birthday).toBeDefined();
  expect(appointment.style.getPropertyValue("--aurora-chip-bg")).toBe("#123456");
  expect(birthday.style.getPropertyValue("--aurora-chip-bg")).toBe("#abcdef");
  expect(appointment.querySelector("ha-icon.corner")?.getAttribute("icon")).toBe("mdi:school");
  expect(birthday.querySelector("ha-icon.before-title")?.getAttribute("icon")).toBe("mdi:cake-variant");
  expect(appointment.querySelector(".chip-time, .ev-time")).toBeNull();
  expect(chips.find((chip) => chip.textContent!.includes("Plain"))?.querySelector(".chip-time, .ev-time")).not.toBeNull();
  const timedTitle = appointment.querySelector<HTMLElement>("[data-event-title]")!;
  const allDayTitle = birthday.querySelector<HTMLElement>("[data-event-title]")!;
  for (const title of [timedTitle, allDayTitle]) {
    const chip = title.closest(".aurora-event-chip")!;
    expect(chip.querySelector(".event-avatar")).not.toBeNull();
    // Emulate the browser shrinking the title box to reserve the avatar space.
    Object.defineProperty(title, "clientWidth", { get: () => {
      const style = getComputedStyle(title);
      return widthRead() + (parseFloat(style.paddingLeft) || 0) + (parseFloat(style.paddingRight) || 0);
    } });
  }
  await nextFrame();
  expect(timedTitle.style.getPropertyValue("--aurora-fitted-title-size")).toBe("");
  chipWidth = 122;
  observer.resize(layout, 700);
  observer.resize(element, 701);
  observer.resize(layout, 701);
  widthRead.mockClear();
  await nextFrame();
  expect(widthRead).toHaveBeenCalledTimes(2);
  expect(timedTitle.style.getPropertyValue("--aurora-fitted-title-size")).toBe("17px");
  expect(allDayTitle.style.getPropertyValue("--aurora-fitted-title-size")).toBe("18px");
  expect(timedTitle.querySelector("[style*='fitted-title-size']")).toBeNull();
  widthRead.mockClear();
  observer.resize(layout, 701);
  observer.resize(layout, 701.5);
  await nextFrame();
  expect(widthRead).not.toHaveBeenCalled();
  chipWidth = 155;
  observer.resize(layout, 800);
  await nextFrame();
  expect(timedTitle.style.getPropertyValue("--aurora-fitted-title-size")).toBe("18px");
  element.config = { ...config, event_font_auto_fit: true, event_font_unbounded_below_width: 900 };
  chipWidth = 122;
  observer.resize(layout, 1000);
  await element.updateComplete;
  await nextFrame();
  expect(timedTitle.style.getPropertyValue("--aurora-fitted-title-size")).toBe("17px");
  expect(allDayTitle.style.getPropertyValue("--aurora-fitted-title-size")).toBe("18px");
  expect(birthday.style.getPropertyValue("--aurora-rule-font-size")).toBe("20px");
  expect(eventAppearanceCss.cssText).toContain("var(--aurora-rule-font-size, var(--aurora-event-font-size))");
  chipWidth = 97;
  observer.resize(layout, 900);
  await nextFrame();
  expect(timedTitle.style.getPropertyValue("--aurora-fitted-title-size")).toBe("14px");
  widthRead.mockClear();
  observer.resize(layout, 899.8);
  await nextFrame();
  expect(widthRead).not.toHaveBeenCalled();
  observer.resize(layout, 899);
  await nextFrame();
  expect(timedTitle.style.getPropertyValue("--aurora-fitted-title-size")).toBe("12px");
  expect(allDayTitle.style.getPropertyValue("--aurora-fitted-title-size")).toBe("13px");
  chipWidth = 30;
  observer.resize(layout, 850);
  await nextFrame();
  expect(timedTitle.style.getPropertyValue("--aurora-fitted-title-size")).toBe("1px");
  chipWidth = 155;
  observer.resize(layout, 880);
  await nextFrame();
  expect(allDayTitle.style.getPropertyValue("--aurora-fitted-title-size")).toBe("20px");
  chipWidth = 97;
  observer.resize(layout, 900);
  await nextFrame();
  expect(timedTitle.style.getPropertyValue("--aurora-fitted-title-size")).toBe("14px");
  expect(allDayTitle.style.getPropertyValue("--aurora-fitted-title-size")).toBe("14px");
  chipWidth = 155;
  observer.resize(layout, 1000);
  await nextFrame();
  expect(allDayTitle.style.getPropertyValue("--aurora-fitted-title-size")).toBe("20px");
  element.config = { ...config, event_font_unbounded_below_width: 900 };
  await element.updateComplete;
  observer.resize(layout, 500);
  await nextFrame();
  expect(timedTitle.style.getPropertyValue("--aurora-fitted-title-size")).toBe("");
  element.config = { ...config, event_font_auto_fit: true };
  await element.updateComplete;
  observer.resize(layout, 800);
  await nextFrame();
  expect(timedTitle.style.getPropertyValue("--aurora-fitted-title-size")).toBe("18px");
  element.config = config;
  await element.updateComplete;
  await nextFrame();
  expect(timedTitle.style.getPropertyValue("--aurora-fitted-title-size")).toBe("");
  expect(root.querySelector(".wrap-titles")).not.toBeNull();
  expect(element.style.getPropertyValue("--aurora-event-font-size")).toBe("18px");
  if (element instanceof AuroraCalendarMonth) {
    const cell = root.querySelector<HTMLElement>(".cell.today")!;
    expect(cell.style.getPropertyValue("--aurora-day-tint")).toBe("color-mix(in srgb, #0af 10%, transparent)");
    expect(cell.style.getPropertyValue("--aurora-day-border")).toBe("#abc");
    expect(cell.style.getPropertyValue("--aurora-day-border-width")).toBe("2px");
    expect(cell.querySelector(".day-num.circle")).not.toBeNull();
  }
  element.config = { ...config, event_font_auto_fit: true };
  await element.updateComplete;
  widthRead.mockClear();
  observer.resize(layout, 550);
  element.remove();
  expect(observer.disconnect).toHaveBeenCalledOnce();
  await nextFrame();
  expect(widthRead).not.toHaveBeenCalled();
  document.body.append(element);
  await nextFrame();
  const reconnected = MockResizeObserver.instances.find((candidate) => candidate.targets.has(element))!;
  expect(reconnected).not.toBe(observer);
  expect(reconnected.targets.has(layout)).toBe(true);
});

it("preserves YAML rule arrays when the visual editor changes typography", async () => {
  const editor = new AuroraCalendarCardEditor();
  editor.setConfig(config);
  document.body.append(editor);
  await editor.updateComplete;
  const changes = vi.fn();
  editor.addEventListener("config-changed", changes);
  const size = editor.shadowRoot!.querySelector<HTMLInputElement>('[name="event_font_size"]')!;
  size.value = "19";
  size.dispatchEvent(new Event("input"));
  expect(changes.mock.calls[0][0].detail.config).toMatchObject({
    event_font_size: 19, event_styles: config.event_styles, day_styles: config.day_styles,
  });
  const toggle = editor.shadowRoot!.querySelector<HTMLInputElement>('[name="event_font_auto_fit"]')!;
  toggle.checked = true;
  toggle.dispatchEvent(new Event("change"));
  await editor.updateComplete;
  const min = editor.shadowRoot!.querySelector<HTMLInputElement>('[name="event_font_min_size"]')!;
  expect(min.max).toBe("19");
  min.value = "16";
  min.dispatchEvent(new Event("input"));
  expect(changes.mock.lastCall![0].detail.config).toMatchObject({
    event_font_auto_fit: true, event_font_min_size: 16, event_styles: config.event_styles, day_styles: config.day_styles,
  });
  const breakpoint = editor.shadowRoot!.querySelector<HTMLInputElement>('[name="event_font_unbounded_below_width"]')!;
  breakpoint.value = "900";
  breakpoint.dispatchEvent(new Event("change"));
  expect(changes.mock.lastCall![0].detail.config.event_font_unbounded_below_width).toBe(900);
});
