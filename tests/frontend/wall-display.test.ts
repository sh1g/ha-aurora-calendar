import { afterEach, expect, it, vi } from "vitest";
import { AuroraCalendarCard } from "../../src/aurora-calendar-card";
import { CONFIG_DEFAULTS, type HomeAssistant } from "../../src/types";
import { completeWallItems, wallDisplayOptions, wallRowHeights } from "../../src/wall-display";
import type { FamilySnapshot } from "../../src/family-profile";
import { type ViewMode } from "../../src/types";

afterEach(() => { document.body.replaceChildren(); });

const config = { ...CONFIG_DEFAULTS, type: "custom:aurora-calendar-card", integration: "aurora_calendar" };
const controls = [".top-toolbar", ".filter-control-wrap", ".view-control-wrap", ".jump-control-wrap",
  ".today-btn", ".nav-btn", ".view-title"];

it.each([{}, { wall_display: { enabled: false, show_filters: false } }])("preserves the standard toolbar by default", async (extra) => {
  const card = new AuroraCalendarCard();
  card.setConfig({ ...config, ...extra });
  card.hass = { states: {} } as HomeAssistant;
  document.body.append(card);
  await card.updateComplete;
  for (const selector of controls) expect(card.shadowRoot!.querySelector<HTMLElement>(selector)?.hidden, selector).toBe(false);
});

it("removes all wall controls from layout and allows individual overrides", async () => {
  const card = new AuroraCalendarCard();
  card.setConfig({ ...config, wall_display: { enabled: true } });
  card.hass = { states: {} } as HomeAssistant;
  document.body.append(card);
  await card.updateComplete;
  for (const selector of controls) expect(card.shadowRoot!.querySelector<HTMLElement>(selector)?.hidden, selector).toBe(true);
  expect(AuroraCalendarCard.styles.cssText).toContain("display: none !important");
  card.setConfig({ ...config, show_today: true, wall_display: { enabled: true, show_filters: true } });
  await card.updateComplete;
  for (const selector of [".top-toolbar", ".today-btn", ".filter-control-wrap"]) {
    expect(card.shadowRoot!.querySelector<HTMLElement>(selector)?.hidden).toBe(false);
  }
  expect(card.shadowRoot!.querySelector<HTMLElement>(".nav-btn")?.hidden).toBe(true);
  expect(wallDisplayOptions({ show_jump_to: false }).show_jump_to).toBe(false);
});

it("renders each managed default view live with its own calendar range and hidden controls", async () => {
  const card = new AuroraCalendarCard();
  const requests = vi.fn(async () => []);
  let publish: (snapshot: FamilySnapshot) => void = () => undefined;
  card.setConfig({ ...config, family_profile: "family", week_start: "sunday", wall_display: { enabled: true } });
  card.hass = {
    states: {}, callApi: requests,
    connection: {
      subscribeMessage: async (callback: typeof publish) => { publish = callback; return () => undefined; },
      subscribeEvents: async () => () => undefined,
    },
  } as unknown as HomeAssistant;
  document.body.append(card);
  await card.updateComplete;
  const root = card.shadowRoot!;
  const cases = [
    ["Month", "aurora-calendar-month", "2027-02-28", "2027-04-04"],
    ["Week", "aurora-calendar-week-box", "2027-02-28", "2027-03-07"],
    ["Biweek", "aurora-calendar-month", "2027-02-28", "2027-03-14"],
    ["Today", "aurora-calendar-time-grid", "2027-03-01", "2027-03-02"],
    ["Next 7 Days", "aurora-calendar-time-grid", "2027-03-01", "2027-03-08"],
    ["Month", "aurora-calendar-month", "2027-02-28", "2027-04-04"],
  ] as const;
  const date = (key: string) => new Date(key + "T00:00:00").toISOString();
  for (const [revision, [mode, tag, start, end]] of cases.entries()) {
    requests.mockClear();
    publish({ revision, profile: {
      display: { year: 2027, month: 3, follow_current_month: false },
      calendar: { default_view: mode as ViewMode, sources: [{ entity: "calendar.test" }] },
    } });
    await card.updateComplete;
    expect(root.querySelector(tag), mode).not.toBeNull();
    if (tag === "aurora-calendar-time-grid") expect(root.querySelector(tag)).toHaveProperty("viewMode", mode);
    for (const selector of controls) expect(root.querySelector<HTMLElement>(selector)?.hidden, selector).toBe(true);
    expect(requests).toHaveBeenCalledWith("GET",
      `calendars/calendar.test?start=${encodeURIComponent(date(start))}&end=${encodeURIComponent(date(end))}`);
  }
});

it("gives a dense week extra space while retaining every week within the viewport", () => {
  expect(wallRowHeights(1000, [100, 300, 100, 200, 100])).toEqual([500 / 3, 300, 500 / 3, 200, 500 / 3]);
  const crowded = wallRowHeights(400, [200, 200, 200, 100, 100]);
  expect(crowded.reduce((sum, height) => sum + height, 0)).toBeCloseTo(400);
  expect(crowded.every((height) => height >= 72)).toBe(true);
});

it("counts only complete cards and reserves an overflow label when needed", () => {
  expect(completeWallItems([90, 140], 140, 18)).toBe(2);
  expect(completeWallItems([90, 140, 160], 150, 18)).toBe(1);
  expect(completeWallItems([30, 70], 40, 18)).toBe(0);
  expect(completeWallItems([], 40, 18)).toBe(0);
});
