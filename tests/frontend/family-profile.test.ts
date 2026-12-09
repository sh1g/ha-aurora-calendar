// @vitest-environment happy-dom
import { describe, expect, it, vi } from "vitest";
import { displayedMonth, stepDisplay, familyEvents, familyMedia, occursOn, type DateEntry } from "../../src/family-profile.js";
import { getDateRange, localToday, normalizeViewMode } from "../../src/utils.js";
import { resolveFamilyMedia } from "../../src/family-media.js";
import type { HomeAssistant } from "../../src/types.js";

const source = "media-source://image_upload/test-photo";
const day = (key: string) => new Date(`${key}T00:00:00`);
const entry = (recurrence: DateEntry["recurrence"], start_date: string): DateEntry => ({ id: "test", start_date, recurrence });

describe("wall display period", () => {
  const december = { year: 2026, month: 12, follow_current_month: true };
  it("steps across years in either direction and persists manual semantics", () => {
    const january = stepDisplay(december, 1);
    expect(january).toEqual({ year: 2027, month: 1, follow_current_month: false });
    expect(stepDisplay(january, -1)).toEqual({ ...december, follow_current_month: false });
    expect(displayedMonth(january, new Date("2027-03-15T12:00:00Z"), "UTC")).toEqual(january);
  });
  it("follows midnight in the HA zone across a month rollover", () => {
    expect(displayedMonth(december, new Date("2027-01-01T07:59:59Z"), "America/Los_Angeles")).toEqual(december);
    expect(displayedMonth(december, new Date("2027-01-01T08:00:00Z"), "America/Los_Angeles"))
      .toEqual({ year: 2027, month: 1, follow_current_month: true });
  });
  it("uses the selected month range with its calendar grid padding", () => {
    const [start, end] = getDateRange("Month", 0, "sunday", new Date(2027, 2, 1));
    expect(start).toEqual(new Date(2027, 1, 28));
    expect(end).toEqual(new Date(2027, 3, 3));
  });
  it("uses Home Assistant civil today for a following wall, and Month for an unsupported saved view", () => {
    const today = localToday(new Date("2027-01-01T04:00:00Z"), "America/Los_Angeles");
    expect(getDateRange("Today", 0, "sunday", today)).toEqual([day("2026-12-31"), day("2026-12-31")]);
    expect(getDateRange("Next 7 Days", 0, "sunday", today)).toEqual([day("2026-12-31"), day("2027-01-06")]);
    expect(normalizeViewMode("week")).toBe("Month");
  });
});

describe("family date recurrence", () => {
  it.each([
    ["none", "2026-01-03", "2026-01-03", true],
    ["none", "2026-01-03", "2027-01-03", false],
    ["weekly", "2026-03-01", "2026-03-15", true],
    ["weekly", "2026-03-01", "2026-03-16", false],
    ["monthly", "2026-01-31", "2026-02-28", false],
    ["monthly", "2026-01-31", "2026-03-31", true],
    ["yearly", "2024-02-29", "2027-02-28", false],
    ["yearly", "2024-02-29", "2028-02-29", true],
    ["yearly", "2026-01-15", "2025-01-15", false],
  ] as const)("%s from %s on %s equals %s", (recurrence, start, date, matches) => {
    expect(occursOn(entry(recurrence, start), day(date))).toBe(matches);
  });
  it("generates bounded events plus badge and watermark references", () => {
    const rule = { ...entry("weekly", "2026-01-03"), photo: { id: "photo", source } };
    expect(familyEvents([rule], day("2026-01-10"), day("2026-01-20")).map(event => event.start))
      .toEqual(["2026-01-10", "2026-01-17"]);
    expect(familyMedia({ badges: [rule], recurring_dates: [{ ...rule, photo_mode: "watermark" }] }, day("2026-01-10"))
      .map(item => [item.media.type, item.media.source])).toEqual([["badge", source], ["background", source]]);
  });
});

describe("family media", () => {
  it("shares runtime resolution and keeps compatible URL sources", async () => {
    const callWS = vi.fn().mockResolvedValue({ url: "/api/image/serve/test/256x256" });
    const hass = { callWS } as unknown as HomeAssistant;
    expect(await resolveFamilyMedia(hass, source)).toBe("/api/image/serve/test/256x256");
    expect(await resolveFamilyMedia(hass, source)).toBe("/api/image/serve/test/256x256");
    expect(callWS).toHaveBeenCalledTimes(1);
    expect(callWS).toHaveBeenCalledWith({ type: "media_source/resolve_media", media_content_id: source });
    expect(resolveFamilyMedia(undefined, "/local/example.jpg")).toBe("/local/example.jpg");
    expect(resolveFamilyMedia(undefined, "https://example.test/photo.jpg")).toBe("https://example.test/photo.jpg");
    expect(resolveFamilyMedia(hass, "blob:example")).toBeUndefined();
    callWS.mockRejectedValueOnce(new Error());
    expect(await resolveFamilyMedia(hass, source + "-missing")).toBeUndefined();
  });
});
