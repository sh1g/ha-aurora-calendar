import { afterEach, expect, it, vi } from "vitest";
import "../../src/aurora-calendar-card";
import { AuroraFamilyTasksCard, normalizeTaskConfig, taskCapacity, visibleTaskCount } from "../../src/family-tasks-card";
import type { HomeAssistant } from "../../src/types";

const groceries = "todo.aurora_test_groceries";
const column = { name: "Groceries", entity: groceries, icon: "mdi:cart-outline" };
const open = (uid: string, summary = uid) => ({ uid, summary, status: "needs_action", due: "2026-12-10" });
const state = { state: "7", attributes: { supported_features: 4 } };
const flush = async (card: AuroraFamilyTasksCard) => {
  for (let i = 0; i < 4; i++) {
    await Promise.resolve();
    await card.updateComplete;
  }
};
class TestResizeObserver {
  static instances: TestResizeObserver[] = [];
  targets = new Set<Element>();
  constructor(private callback: () => void) { TestResizeObserver.instances.push(this); }
  observe(target: Element) { this.targets.add(target); }
  unobserve(target: Element) { this.targets.delete(target); }
  disconnect() { this.targets.clear(); }
  notify() { this.callback(); }
}
const mockGeometry = (area: Element, height: number) => {
  area.getBoundingClientRect = () => ({ height }) as DOMRect;
  area.querySelector(".measure .task-row")!.getBoundingClientRect = () => ({ height: 39, bottom: 39 }) as DOMRect;
  area.querySelector(".measure .foot")!.getBoundingClientRect = () => ({ bottom: 61 }) as DOMRect;
};
const mount = async (config: unknown, hass?: HomeAssistant) => {
  vi.stubGlobal("ResizeObserver", TestResizeObserver);
  const card = new AuroraFamilyTasksCard();
  card.setConfig(config);
  card.hass = hass;
  document.body.append(card);
  await flush(card);
  for (const area of card.shadowRoot!.querySelectorAll(".item-area")) mockGeometry(area, 304);
  TestResizeObserver.instances.at(-1)?.notify();
  await flush(card);
  return card;
};

afterEach(() => {
  document.body.replaceChildren();
  TestResizeObserver.instances = [];
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

it("normalizes optional settings and caps the number of columns and items", () => {
  expect(normalizeTaskConfig({}).columns).toEqual([]);
  expect(normalizeTaskConfig({
    columns: [{ ...column, max_items: 200 }, { entity: "light.kitchen", max_items: -2 }, { entity: "todo.any_provider", max_items: "auto" }, column],
    show_counts: false, show_due: false, compact: false,
  })).toMatchObject({
    columns: [{ entity: groceries, maxItems: 200 }, { entity: undefined, maxItems: 1 }, { entity: "todo.any_provider", maxItems: undefined }],
    showCounts: false, showDue: false, compact: false,
  });
  expect(normalizeTaskConfig({ columns: [column] }).columns[0].maxItems).toBeUndefined();
});

it("uses the space after header and padding, reserving a footer only when required", () => {
  const height = 360 - 24 - 30 - 2;
  const capacity = taskCapacity(height, 39, 22);
  expect(capacity).toEqual({ rows: 7, rowsWithFooter: 7 });
  expect(visibleTaskCount(7, capacity)).toBe(7);
  expect(visibleTaskCount(7, capacity, 5)).toBe(5);
  expect(visibleTaskCount(7, taskCapacity(273, 39, 22))).toBe(7);
  expect(visibleTaskCount(8, taskCapacity(273, 39, 22))).toBe(6);
  expect(visibleTaskCount(7, taskCapacity(272, 39, 22))).toBe(6);
  expect(visibleTaskCount(7, taskCapacity(273, 39, 22), undefined, true)).toBe(6);
});

it("fits each list independently and only rerenders when capacity changes", async () => {
  const columns = [column, { name: "To Dos", entity: "todo.todos", max_items: "auto" }, { name: "Household", entity: "todo.household" }];
  const sizes = [7, 5, 6];
  const states = Object.fromEntries(columns.map(({ entity }) => [entity, state]));
  const callWS = vi.fn(async ({ entity_id }) => ({
    items: Array.from({ length: sizes[columns.findIndex(({ entity }) => entity === entity_id)] },
      (_, i) => open(String(i), "A long two-line task with a due date")),
  }));
  const card = await mount({ columns }, { states, callWS } as unknown as HomeAssistant);
  expect(TestResizeObserver.instances).toHaveLength(1);
  const [observer] = TestResizeObserver.instances;
  const areas = Array.from(card.shadowRoot!.querySelectorAll(".item-area"));
  const visible = () => areas.map((area) => area.querySelectorAll("li").length);
  const footers = () => areas.map((area) => area.querySelector(".item-area > .foot")?.textContent?.trim() ?? "");
  expect(observer.targets.size).toBe(3);
  expect(visible()).toEqual(sizes);
  expect(footers()).toEqual(["", "", ""]);
  mockGeometry(areas[0], 235);
  observer.notify();
  await flush(card);
  expect(visible()).toEqual([5, 5, 6]);
  expect(footers()).toEqual(["+ 2 more", "", ""]);
  const redraw = vi.spyOn(card, "requestUpdate");
  observer.notify();
  expect(redraw).not.toHaveBeenCalled();
  mockGeometry(areas[0], 304);
  observer.notify();
  await flush(card);
  expect(visible()).toEqual(sizes);
  card.remove();
  expect(observer.targets.size).toBe(0);
});

it("registers with the hero and calendar and renders unavailable or empty columns safely", async () => {
  expect(customElements.get("aurora-family-tasks-card")).toBe(AuroraFamilyTasksCard);
  expect(customElements.get("aurora-family-hero-card")).toBeDefined();
  expect(customElements.get("aurora-calendar-card")).toBeDefined();
  const empty = await mount({});
  expect(empty.shadowRoot!.querySelector("ha-card")).toBeNull();
  const hass = { states: { [groceries]: state }, callWS: vi.fn().mockResolvedValue({ items: [] }) } as unknown as HomeAssistant;
  const card = await mount({ columns: [column, { name: "Invalid", entity: "calendar.invalid" }, { name: "Offline", entity: "todo.offline" }] }, hass);
  expect([...card.shadowRoot!.querySelectorAll(".empty")].map((item) => item.textContent?.trim())).toEqual(["All done", "Unavailable", "Unavailable"]);
  expect(card.shadowRoot!.querySelectorAll("section")).toHaveLength(3);
});

it("keeps incomplete items ordered, deduplicates them and limits visible rows", async () => {
  const items = [open("milk"), { ...open("done"), status: "completed" }, open("eggs"), open("milk"), open("coffee"), open("tea")];
  const callWS = vi.fn().mockResolvedValue({ items });
  const hass = { states: { [groceries]: state }, callWS } as unknown as HomeAssistant;
  const card = await mount({ columns: [{ ...column, max_items: 2 }], show_counts: true, show_due: true }, hass);
  const root = card.shadowRoot!;
  expect([...root.querySelectorAll(".summary")].map((item) => item.textContent)).toEqual(["milk", "eggs"]);
  expect(root.querySelector(".count")?.textContent).toBe("4");
  expect(root.querySelector(".item-area > .foot")?.textContent?.trim()).toBe("+ 2 more");
  expect(root.querySelector(".due")?.textContent).toMatch(/Dec.*10|10.*Dec/i);
  card.hass = { ...hass };
  await flush(card);
  expect(callWS).toHaveBeenCalledOnce();
  expect(root.querySelectorAll("li")).toHaveLength(2);
});

it("subscribes to list updates and completes the configured entity without optimistic removal", async () => {
  let emit!: (payload: unknown) => void;
  const unsubscribe = vi.fn();
  const subscribeMessage = vi.fn((callback) => { emit = callback; return Promise.resolve(unsubscribe); });
  const callService = vi.fn().mockResolvedValue(undefined);
  const callWS = vi.fn().mockResolvedValue({ items: [open("eggs")] });
  const hass = { states: { [groceries]: state }, callService, callWS, connection: { subscribeMessage } } as unknown as HomeAssistant;
  const card = await mount({ columns: [column], show_counts: false, show_due: false }, hass);
  expect(subscribeMessage).toHaveBeenCalledWith(expect.any(Function), { type: "todo/item/subscribe", entity_id: groceries });
  emit({ items: [open("milk"), open("eggs")] });
  await flush(card);
  const root = card.shadowRoot!;
  expect(root.querySelector(".due")).toBeNull();
  expect(root.querySelector(".count")).toBeNull();
  root.querySelector<HTMLButtonElement>("button")!.click();
  expect(root.querySelectorAll("li")).toHaveLength(2);
  await flush(card);
  expect(callService).toHaveBeenCalledWith("todo", "update_item", { item: "milk", status: "completed" }, { entity_id: groceries });
  expect(root.querySelector(".summary")?.textContent).toBe("eggs");
  root.querySelector<HTMLButtonElement>("button.undo")!.click();
  await flush(card);
  expect(callService).toHaveBeenLastCalledWith("todo", "update_item", { item: "milk", status: "needs_action" }, { entity_id: groceries });
  expect(root.querySelector("button.undo")).toBeNull();
  emit({ items: [open("coffee")] });
  await flush(card);
  expect(root.querySelector(".summary")?.textContent).toBe("coffee");
  card.remove();
  expect(unsubscribe).toHaveBeenCalledOnce();
});

it("keeps a task available to retry after a completion failure", async () => {
  const callService = vi.fn().mockRejectedValue(new Error("failed"));
  const callWS = vi.fn().mockResolvedValue({ items: [open("milk")] });
  const card = await mount({ columns: [column] }, { states: { [groceries]: state }, callWS, callService } as unknown as HomeAssistant);
  const root = card.shadowRoot!;
  root.querySelector<HTMLButtonElement>("button")!.click();
  await flush(card);
  expect(root.querySelector(".summary")?.textContent).toBe("milk");
  expect(root.querySelector<HTMLButtonElement>("button")!.disabled).toBe(false);
  expect(root.querySelector("[role=status]")?.textContent).toContain("Couldn’t complete");
});

it("defines equal columns, bounded rows, and a narrow-width stack", () => {
  const css = AuroraFamilyTasksCard.styles.cssText;
  expect(css).toContain("repeat(var(--task-columns), minmax(0, 1fr))");
  expect(css).toContain("height: clamp(270px, 19vh, 360px)");
  expect(css).toContain("font-size: 20px");
  expect(css).toContain("font-size: 17px");
  expect(css).toContain("ha-card.compact { --task-row-height: 39px;");
  expect(css).toContain("height: var(--task-row-height)");
  expect(css).toContain("-webkit-line-clamp: 2");
  expect(css).toContain("@container (max-width: 540px)");
  expect(css).toContain("grid-template-columns: minmax(0, 1fr)");
});
