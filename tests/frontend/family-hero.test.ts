import { afterEach, describe, expect, it, vi } from "vitest";
import "../../src/aurora-calendar-card";
import { AuroraFamilyHeroCard } from "../../src/family-hero-card";
import { formatHeroPeriod, heroPeriod, normalizeHeroConfig, selectHero } from "../../src/family-hero";
import type { CalendarEvent, HomeAssistant } from "../../src/types";

const photo = (name: string) => `/local/${name}.jpg`;
const now = new Date("2026-12-08T17:00:00Z");
const zone = "America/Los_Angeles";
const at = (date: string) => heroPeriod(new Date(`${date}T17:00:00Z`), 1, zone);
const event = (title: string, start: string, end: string, calendarEntity = "calendar.family"): CalendarEvent => ({
  id: title, title, start, end, all_day: true, person: "Family", color: "", calendarEntity,
});
const birthday = event("Birthday - Aurora Test", "2026-12-09", "2026-12-10");
const anniversary = event("Anniversary - Aurora Test", "2026-12-20", "2026-12-21");
const holiday = event("Holiday", "2026-12-25", "2026-12-26", "calendar.holidays");
const overrides = [
  { name: "Birthday week", priority: 100, match: { title: { contains: "Birthday" } }, image: photo("birthday"), image_position: "center 35%" },
  { name: "Anniversary week", priority: 90, match: { title: "Anniversary" }, image: photo("anniversary") },
  { name: "Holiday week", priority: 80, match: { calendar: "holiday" }, image: photo("holiday") },
];
const rotation = { images: ["a", "b", "c"].map(photo) };

afterEach(() => {
  document.body.replaceChildren();
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe("family hero selection", () => {
  it("uses safe settings and accepts local and HTTPS photos", () => {
    const defaults = normalizeHeroConfig({});
    expect(defaults).toMatchObject({ height: "clamp(260px, 32vh, 600px)", images: [], weekStart: 1, imagePosition: "center", transition: 400 });
    expect(selectHero(defaults, at("2026-12-08"), [])).toBeUndefined();
    expect(normalizeHeroConfig({
      height: "calc(100vh)", min_height: 700, max_height: 200, transition_ms: 8000, image_position: "bad; color:red",
      rotation: { week_start: "sunday", images: [photo("a"), "https://example.com/b.jpg", "javascript:alert(1)", "file:///x", "http://example.com/x"] },
      fallback_image: photo("fallback"),
    })).toMatchObject({ height: "clamp(700px, 32vh, 700px)", transition: 2000, imagePosition: "center",
      weekStart: 0, images: [photo("a"), "https://example.com/b.jpg"], fallback: photo("fallback") });
    expect(normalizeHeroConfig({ fallback_image: "vbscript:x", transition_ms: -20, image_position: "40% 50%" }))
      .toMatchObject({ fallback: undefined, imagePosition: "40% 50%", transition: 0 });
  });

  it("advances by week deterministically across the ISO year boundary", () => {
    const cfg = normalizeHeroConfig({ rotation });
    expect(at("2026-12-28").label).toBe("Week 53");
    expect(at("2027-01-04").label).toBe("Week 1");
    const first = at("2026-12-28");
    const next = at("2027-01-04");
    expect(next.index).toBe(first.index + 1);
    expect(selectHero(cfg, first, [])).toEqual(selectHero(cfg, at("2027-01-03"), []));
    const current = cfg.images.indexOf(selectHero(cfg, first, [])!.image);
    expect(selectHero(cfg, next, [])?.image).toBe(cfg.images[(current + 1) % 3]);
    expect(selectHero(normalizeHeroConfig({ rotation: { images: [photo("only")] } }), next, [])?.image).toBe(photo("only"));
  });

  it("uses Home Assistant's local week start and DST-adjusted boundaries", () => {
    const period = heroPeriod(new Date("2026-11-01T10:00:00Z"), 0, zone);
    expect(period.start.toISOString()).toBe("2026-11-01T07:00:00.000Z");
    expect(period.end.toISOString()).toBe("2026-11-08T08:00:00.000Z");
    expect(at("2026-12-08").start.toISOString()).toBe("2026-12-07T08:00:00.000Z");
    expect(at("2026-12-08").nextDay.toISOString()).toBe("2026-12-09T08:00:00.000Z");
  });

  it("selects birthday, anniversary and holiday overrides plus rotation and fallback", () => {
    const cfg = normalizeHeroConfig({ overrides, rotation, fallback_image: photo("fallback") });
    expect(selectHero(cfg, at("2026-12-08"), [birthday, anniversary, holiday])).toMatchObject({
      image: photo("birthday"), position: "center 35%", diagnostic: "Birthday week • override",
    });
    expect(selectHero(cfg, at("2026-12-20"), [birthday, anniversary, holiday])?.image).toBe(photo("anniversary"));
    expect(selectHero(cfg, at("2026-12-25"), [birthday, anniversary, holiday])?.image).toBe(photo("holiday"));
    expect(selectHero(cfg, at("2026-12-01"), [birthday, anniversary, holiday])?.diagnostic).toContain("rotation");
    expect(selectHero(normalizeHeroConfig({ fallback_image: photo("fallback") }), at("2026-12-15"), [])?.image).toBe(photo("fallback"));
  });

  it("prioritizes today's overrides, then priority and later ties with the shared matcher", () => {
    const match = { all: [{ any: [{ title: "Birthday" }, { title: "Anniversary" }] }, { not: { calendar: "holidays" } }] };
    const rule = { scope: "day", match };
    const cfg = normalizeHeroConfig({ rotation, overrides: [...overrides,
      { ...rule, priority: 20, image: photo("first") }, { ...rule, priority: 20, image: photo("last") },
      { ...rule, priority: 5, image: photo("low") },
      { ...rule, priority: 99, enabled: false, image: photo("disabled") },
    ] });
    expect(selectHero(cfg, at("2026-12-09"), [birthday])?.image).toBe(photo("last"));
    expect(selectHero(cfg, at("2026-12-08"), [birthday])?.image).toBe(photo("birthday"));
    expect(selectHero(cfg, at("2026-12-10"), [birthday])?.image).toBe(photo("birthday"));
  });
});

class ImageProbe {
  static requests: ImageProbe[] = [];
  onload?: () => void;
  onerror?: () => void;
  source = "";
  set src(value: string) {
    this.source = value;
    ImageProbe.requests.push(this);
  }
}

const attach = async (config: unknown, hass?: HomeAssistant) => {
  ImageProbe.requests = [];
  vi.stubGlobal("Image", ImageProbe);
  const card = new AuroraFamilyHeroCard();
  card.setConfig(config);
  card.hass = hass;
  document.body.append(card);
  await card.updateComplete;
  return card;
};

it("preloads the selected image, tries the fallback once, and preserves dimensions on failure", async () => {
  const card = await attach({ rotation: { images: [photo("selected")] }, fallback_image: photo("fallback"), debug: true });
  const frame = card.shadowRoot!.querySelector("ha-card")!;
  const height = frame.style.getPropertyValue("--hero-height");
  expect(card.shadowRoot!.querySelector("img")).toBeNull();
  ImageProbe.requests[0].onerror!();
  expect(ImageProbe.requests.map((request) => request.source)).toEqual([photo("selected"), photo("fallback")]);
  ImageProbe.requests[1].onerror!();
  await card.updateComplete;
  expect(ImageProbe.requests).toHaveLength(2);
  expect(card.shadowRoot!.querySelector("img")).toBeNull();
  expect(frame.style.getPropertyValue("--hero-height")).toBe(height);
});

it("renders loaded images and keeps the hero width bounded in separate cards", async () => {
  expect(customElements.get("aurora-calendar-card")).toBeDefined();
  expect(customElements.get("aurora-family-hero-card")).toBe(AuroraFamilyHeroCard);
  const card = await attach({ rotation });
  ImageProbe.requests.at(-1)!.onload!();
  await card.updateComplete;
  expect(card.shadowRoot!.querySelector("img")?.alt).toBe("");
  expect(AuroraFamilyHeroCard.styles.cssText).toContain("max-width: 100%");
  expect(AuroraFamilyHeroCard.styles.cssText).toContain("overflow: hidden");
  expect(AuroraFamilyHeroCard.styles.cssText).toContain("height: var(--hero-height)");
});

it("renders the optional current month overlay independently of hero debug", async () => {
  vi.useFakeTimers();
  vi.setSystemTime(now);
  const card = await attach({ period_overlay: { enabled: true, position: "bottom_right", font_size: 100, font_weight: 200 } },
    { config: { time_zone: zone }, locale: { language: "en-US" } } as HomeAssistant);
  const overlay = card.shadowRoot!.querySelector<HTMLElement>(".period-overlay")!;
  expect(overlay.textContent).toBe("December 2026");
  expect(overlay.dataset.position).toBe("bottom_right");
  expect(overlay.style.getPropertyValue("--period-size")).toBe("64px");
  expect(overlay.style.getPropertyValue("--period-weight")).toBe("400");
  expect(card.shadowRoot!.querySelector(".diagnostic")).toBeNull();
  const defaults = normalizeHeroConfig({ period_overlay: { position: "invalid" } }).periodOverlay;
  expect(defaults).toMatchObject({ enabled: false, source: "current", position: "bottom_left", fontSize: 34 });
  expect(formatHeroPeriod(defaults, new Date("2027-01-01T01:00:00Z"), "en-US", zone)).toBe("December 2026");
});

it("fetches one configured week, reuses the result, and invalidates for entity changes", async () => {
  vi.useFakeTimers();
  vi.setSystemTime(now);
  const callApi = vi.fn().mockResolvedValue([{
    summary: birthday.title, start: { date: birthday.start }, end: { date: birthday.end },
  }]);
  const hass = { config: { time_zone: zone }, states: {}, callApi } as unknown as HomeAssistant;
  const cfg = { rotation, overrides, entities: ["calendar.family"] };
  const card = await attach(cfg, hass);
  await Promise.resolve();
  await Promise.resolve();
  expect(callApi).toHaveBeenCalledTimes(1);
  expect(decodeURIComponent(callApi.mock.calls[0][1])).toBe("calendars/calendar.family?start=2026-12-07T08:00:00.000Z&end=2026-12-14T08:00:00.000Z");
  card.hass = { ...hass };
  await card.updateComplete;
  expect(callApi).toHaveBeenCalledTimes(1);
  card.setConfig({ ...cfg, entities: ["calendar.children"] });
  await card.updateComplete;
  expect(callApi).toHaveBeenCalledTimes(2);
  expect(callApi.mock.calls[1][1]).toContain("calendars/calendar.children");
});

it("refreshes after the next local midnight and clears the timer on disconnect", async () => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2026-12-14T07:59:59.000Z"));
  const hass = { config: { time_zone: zone }, states: {} } as HomeAssistant;
  const card = await attach({ rotation }, hass);
  const original = ImageProbe.requests.at(-1)?.source;
  await vi.advanceTimersByTimeAsync(1100);
  expect(ImageProbe.requests.at(-1)?.source).not.toBe(original);
  expect(vi.getTimerCount()).toBe(1);
  card.remove();
  expect(vi.getTimerCount()).toBe(0);
});
