import { afterEach, expect, it, vi } from "vitest";
import { AuroraCalendarCard } from "../../src/aurora-calendar-card";
import { CONFIG_DEFAULTS, type HomeAssistant } from "../../src/types";
import type { FamilySnapshot } from "../../src/family-profile";

afterEach(() => document.body.replaceChildren());

const title = "Fixture appointment";
async function mountWall() {
  const card = new AuroraCalendarCard();
  let publish: (snapshot: FamilySnapshot) => void = () => undefined;
  card.setConfig({
    ...CONFIG_DEFAULTS, type: "custom:aurora-calendar-card", integration: "aurora_calendar",
    family_profile: "family", wall_display: { enabled: true }, tap_day_opens_day_view: false,
  });
  card.hass = {
    states: {},
    callApi: async () => [{ summary: title, start: { date: "2027-03-04" }, end: { date: "2027-03-05" },
      description: "Fixture description", location: "Fixture location" }],
    connection: {
      subscribeMessage: async (callback: typeof publish) => { publish = callback; return () => undefined; },
      subscribeEvents: async () => () => undefined,
    },
  } as unknown as HomeAssistant;
  document.body.append(card);
  await card.updateComplete;
  publish({ revision: 1, profile: {
    display: { year: 2027, month: 3, follow_current_month: false },
    calendar: { sources: [{ entity: "calendar.test", label: "Fixture source" }] },
  } });
  await card.updateComplete;
  await card.updateComplete;
  const root = card.shadowRoot!;
  const month = root.querySelector("aurora-calendar-month")!;
  await month.updateComplete;
  await vi.waitFor(() => expect(month.shadowRoot?.querySelector(".aurora-event-chip")).not.toBeNull());
  return { card, root, month: month.shadowRoot! };
}

it("opens the existing event details on a wall chip without also opening the day", async () => {
  const { card, root, month } = await mountWall();
  expect(getComputedStyle(card).pointerEvents).not.toBe("none");
  month.querySelector<HTMLElement>(".aurora-event-chip")!.click();
  await card.updateComplete;
  const dialog = root.querySelector('[role="dialog"]')!;
  expect(dialog.getAttribute("aria-label")).toBe(title);
  expect(dialog.textContent).toContain("Fixture source");
  expect(dialog.textContent).toContain("Fixture description");
  expect(dialog.textContent).toContain("Fixture location");
  expect(root.querySelector(".wall-day-dialog")).toBeNull();
});

it("opens an empty date from the wall cell despite the legacy day toggle", async () => {
  const { card, root, month } = await mountWall();
  const empty = [...month.querySelectorAll<HTMLElement>(".cell")].find(cell => !cell.querySelector(".chip"))!;
  empty.click();
  await card.updateComplete;
  expect(root.querySelector(".wall-day-dialog")?.textContent).toContain("No events");
  expect(root.querySelector("aurora-calendar-month")).not.toBeNull();
});

it("opens the complete date list from overflow and reuses event details from the list", async () => {
  const { card, root, month } = await mountWall();
  const chip = month.querySelector(".aurora-event-chip")!;
  chip.setAttribute("data-wall-omitted", "");
  const overflow = chip.closest(".cell")!.querySelector<HTMLButtonElement>("button.wall-overflow")!;
  overflow.hidden = false;
  overflow.click();
  await card.updateComplete;
  const item = root.querySelector<HTMLButtonElement>(".wall-day-event")!;
  expect(item.textContent).toContain(title);
  item.click();
  await card.updateComplete;
  expect(root.querySelector('[role="dialog"]')?.getAttribute("aria-label")).toBe(title);
});

it("keeps decorative day backgrounds and badges out of hit testing", async () => {
  const { month } = await mountWall();
  const css = [...month.querySelectorAll("style")].map(style => style.textContent).join("\n")
    || (customElements.get("aurora-calendar-month") as unknown as { styles: { cssText: string } }).styles.cssText;
  expect(css).toMatch(/\.cell > \.day-media-background\s*\{[^}]*pointer-events: none/);
  expect(css).toMatch(/\.day-media-badges\s*\{[^}]*pointer-events: none/);
  expect(css).toMatch(/\.wall-grid \.events-scroll\s*\{[^}]*isolation: isolate/);
});
