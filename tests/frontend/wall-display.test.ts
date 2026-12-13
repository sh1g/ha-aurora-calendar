import { afterEach, expect, it, vi } from "vitest";
import { AuroraFamilyManagerCard } from "../../src/family-manager-card";
import { fitTitleSize, titleFitMinimum } from "../../src/event-title-fit";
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

it.each([undefined, 14])("shows the managed minimum and preserves saved values (%s)", async (saved) => {
  const manager = new AuroraFamilyManagerCard();
  manager.setConfig({});
  document.body.append(manager);
  const calendar = saved ? { event_font_min_size: saved } : {};
  manager["accept"]({ revision: 1, profile: { calendar } });
  await manager.updateComplete;
  const root = manager.shadowRoot!;
  Array.from(root.querySelectorAll("nav button")).find(b => b.textContent === "Calendar")!.click();
  await manager.updateComplete;
  const field = Array.from(root.querySelectorAll("label")).find(l => l.textContent!.includes("Minimum event font"))!
    .querySelector("input")!;
  expect(field.valueAsNumber).toBe(saved ?? 12);
  field.value = "12";
  expect(field.checkValidity()).toBe(true);
  const card = new AuroraCalendarCard();
  card.setConfig({ type: config.type, family_profile: "family", ...calendar } as typeof config);
  expect(card["_config"]).toMatchObject({ event_font_auto_fit: true, event_font_size: 18, event_font_min_size: saved ?? 12 });
});

it("only allows sub-12px width fitting below the emergency threshold", () => {
  const fit = (word: string, width: number) => fitTitleSize(word, 90, titleFitMinimum(12, 18, 900, width),
    18, false, (text, size) => text.length * size);
  expect(fit("Park", 1080)).toBe(18);
  expect(fit("Pickup", 1080)).toBe(15);
  expect(fit("Appointment", 900)).toBe(12);
  expect(fit("Appointment", 390)).toBeLessThan(12);
});

for (const mode of ["Month", "Biweek"] as const) {
  it.each([2, 6])(mode + " measures complete Feb 5 cards after height fitting (%i events)", async (count) => {
    const card = new AuroraCalendarCard();
    const events = Array.from({ length: count }, (_, i) => ({
      summary: i ? "SDSUSD Family Friday & Coffee with the Principal (tentative)" : "Aurora Test Holiday",
      start: { date: "2027-02-05" }, end: { date: "2027-02-06" },
    }));
    card.setConfig({ ...config, family_profile: "family", wall_display: { enabled: true } });
    card.hass = {
      states: {}, callApi: async () => events, connection: {
        subscribeEvents: async () => () => undefined,
        subscribeMessage: async (cb: (snapshot: FamilySnapshot) => void) => {
          cb({ revision: 1, profile: { display: { year: 2027, month: 2, follow_current_month: false },
            calendar: { default_view: mode, sources: [{ entity: "calendar.test" }],
              event_font_auto_fit: true, event_font_min_size: 12, event_font_size: 18 } } });
          return () => undefined;
        },
      },
    } as unknown as HomeAssistant;
    document.body.append(card);
    await card.updateComplete;
    const month = card.shadowRoot!.querySelector("aurora-calendar-month")!;
    const root = month.shadowRoot!;
    await vi.waitFor(() => expect(root.querySelectorAll(".aurora-event-chip")).toHaveLength(count));
    const grid = root.querySelector<HTMLElement>(".cells")!;
    const cell = grid.querySelector(".aurora-event-chip")!.closest(".cell")!;
    const scroller = cell.querySelector(".events-scroll")!;
    const chips = Array.from(cell.querySelectorAll<HTMLElement>(".aurora-event-chip"));
    const overflow = cell.querySelector<HTMLButtonElement>(".wall-overflow")!;
    const titles = chips.map(chip => chip.querySelector<HTMLElement>("[data-event-title]")!);
    const key = "--aurora-fitted-title-size";
    const seed = () => titles.forEach(title => title.style.setProperty(key, "18px"));
    const size = () => parseFloat(titles[0].style.getPropertyValue(key));
    seed();
    // happy-dom has no layout engine. Model line wrapping with a height jump above 12px.
    let height = 100;
    Object.defineProperty(grid, "clientHeight", { value: 360 });
    cell.getBoundingClientRect = () => new DOMRect(0, 0, 150, height + 40);
    scroller.getBoundingClientRect = () => new DOMRect(0, 0, 140, height);
    chips.forEach((chip, i) => {
      chip.getBoundingClientRect = () => new DOMRect(0, 0, 140, (i + 1) * (size() > 12 ? 85 : 48));
    });
    month["_fitWallRows"]();
    expect(size()).toBe(12);
    expect(chips.filter(c => !c.hasAttribute("data-wall-omitted"))).toHaveLength(count === 2 ? 2 : 1);
    expect(overflow.hidden).toBe(count === 2);
    expect(overflow.textContent).toBe(count === 2 ? "" : "+5");
    height = 600;
    seed();
    month["_fitWallRows"]();
    expect(size()).toBe(18);
    expect(overflow.hidden).toBe(true);
    expect(cell.querySelector("[data-wall-omitted]")).toBeNull();
  });
}
