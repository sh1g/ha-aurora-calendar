import { matchDayContext, safeColor } from "./style-rules.js";
import type { CalendarEvent } from "./types.js";
import { dateKey } from "./utils.js";
import { stableLocalPhoto } from "./family-media.js";

export const BADGE_POSITIONS = ["top_right", "top_left", "bottom_right", "bottom_left"] as const;
export const BACKGROUND_POSITIONS = ["center", "top", "bottom", "left", "right"] as const;
export const WATERMARK_POSITIONS = [...BACKGROUND_POSITIONS, "top_left", "top_right", "bottom_left", "bottom_right"] as const;
export const BACKGROUND_MODES = ["watermark", "fill"] as const;
export const DEFAULT_WATERMARK_OPACITY = 0.07;
export const NEW_DAY_IMAGE_OPACITY = 0.2;
export const BADGE_SHAPES = ["circle", "rounded", "square"] as const;
export const OBJECT_FITS = ["cover", "contain"] as const;
export const SPAN_MODES = ["all_days", "first_day", "last_day"] as const;
export const BACKGROUND_SIZES = ["cover", "contain", "auto"] as const;
export const BACKGROUND_REPEATS = ["no-repeat", "repeat", "repeat-x", "repeat-y"] as const;
export const BLEND_MODES = ["normal", "multiply", "screen", "overlay", "soft-light"] as const;

type MediaBase = {
  source: string;
  opacity: number;
  object_fit: typeof OBJECT_FITS[number];
  span_mode: typeof SPAN_MODES[number];
};
export type Badge = MediaBase & {
  type: "badge";
  position: typeof BADGE_POSITIONS[number];
  shape: typeof BADGE_SHAPES[number];
  size: number;
  border_width: number;
  border_color: string;
  offset_x: number;
  offset_y: number;
};
export type Background = MediaBase & {
  type: "background";
  render_mode: typeof BACKGROUND_MODES[number];
  scale: number;
  position: typeof WATERMARK_POSITIONS[number];
  size: typeof BACKGROUND_SIZES[number];
  repeat: typeof BACKGROUND_REPEATS[number];
  blend_mode: typeof BLEND_MODES[number];
  focal_x?: number;
  focal_y?: number;
};
export interface DayMediaRule {
  name?: string;
  enabled?: boolean;
  priority?: number;
  match: Record<string, unknown>;
  media: ({ type: "badge" } & Partial<Badge>) | ({ type: "background" } & Partial<Background>);
}
type Settings = Partial<{
  day_media: DayMediaRule[];
  day_media_badge_size: number;
  day_media_badge_gap: number;
  day_media_max_badges: number;
  day_media_background_opacity: number;
}>;

const record = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);
const number = (value: unknown, min: number, max: number, fallback: number): number =>
  typeof value === "number" && Number.isFinite(value) ? Math.max(min, Math.min(max, value)) : fallback;
export const dayImageOpacity = (value: unknown, fallback: number) => number(value, 0, 1, fallback);
function option<T extends string>(value: unknown, choices: readonly T[], fallback: T): T {
  return typeof value === "string" && choices.some((choice) => choice === value) ? value as T : fallback;
}

export function safeMediaSource(source: unknown): string | undefined {
  if (stableLocalPhoto(source)) return source;
  if (typeof source !== "string" || /[\\\u0000-\u001f\u007f]/.test(source)) return;
  const input = source.trim();
  try {
    if (input.startsWith("/local/")) {
      if (/%(?:2f|5c|25)/i.test(input)) return;
      const url = new URL(input, "https://aurora.invalid");
      if (url.pathname.startsWith("/local/") && url.pathname.length > 7) return url.pathname + url.search + url.hash;
    } else if (/^https:\/\//i.test(input)) {
      const url = new URL(input);
      if (url.hostname && !url.username && !url.password) return url.href;
    }
  } catch {
    // Invalid URLs are ignored.
  }
}

type NormalizedRule = { match: Record<string, unknown>; media: Badge | Background; priority: number; index: number; eventMatch: boolean };

function usesEventFields(match: Record<string, unknown>, depth = 0): boolean {
  if (depth > 12) return false;
  return Object.entries(match).some(([key, value]) => {
    if (["calendar", "title", "description", "location", "all_day"].includes(key)) return true;
    if (key === "not" && record(value)) return usesEventFields(value, depth + 1);
    return ["any", "all", "and"].includes(key) && Array.isArray(value) &&
      value.some((item) => record(item) && usesEventFields(item, depth + 1));
  });
}

export function normalizeDayMedia(config: Settings) {
  const badgeSize = number(config.day_media_badge_size, 16, 64, 30);
  const badgeGap = number(config.day_media_badge_gap, 0, 12, 4);
  const maxBadges = Math.round(number(config.day_media_max_badges, 1, 5, 3));
  const rules: NormalizedRule[] = [];
  const configured = Array.isArray(config.day_media) ? config.day_media : [];
  configured.forEach((rule, index) => {
    if (!record(rule) || rule.enabled === false || !record(rule.match) || !record(rule.media)) return;
    const media = rule.media;
    const source = safeMediaSource(media.source);
    if (!source) return;
    const base = {
      source,
      object_fit: option(media.object_fit, OBJECT_FITS, "cover"),
      span_mode: option(media.span_mode, SPAN_MODES, "all_days"),
    };
    let appearance: Badge | Background;
    if (media.type === "badge") {
      appearance = {
        ...base, type: "badge",
        size: number(media.size, 16, 64, badgeSize),
        opacity: dayImageOpacity(media.opacity, 1),
        position: option(media.position, BADGE_POSITIONS, "top_right"),
        shape: option(media.shape, BADGE_SHAPES, "circle"),
        border_width: number(media.border_width, 0, 4, 0),
        border_color: safeColor(media.border_color) ?? "transparent",
        offset_x: number(media.offset_x, -20, 20, 0),
        offset_y: number(media.offset_y, -20, 20, 0),
      };
    } else if (media.type === "background") {
      const renderMode = option(media.render_mode, BACKGROUND_MODES, "watermark");
      const watermark = renderMode === "watermark";
      const opacity = dayImageOpacity(config.day_media_background_opacity, watermark ? DEFAULT_WATERMARK_OPACITY : 0.08);
      const objectFit = option(media.object_fit, OBJECT_FITS, watermark ? "contain" : "cover");
      appearance = {
        ...base, type: "background", render_mode: renderMode,
        scale: number(media.scale, 20, 90, 50),
        object_fit: objectFit,
        size: watermark ? objectFit : option(media.size, BACKGROUND_SIZES, objectFit),
        opacity: dayImageOpacity(media.opacity, opacity),
        focal_x: typeof media.focal_x === "number" ? number(media.focal_x, 0, 100, 50) : undefined,
        focal_y: typeof media.focal_y === "number" ? number(media.focal_y, 0, 100, 50) : undefined,
        position: watermark
          ? option(media.position, WATERMARK_POSITIONS, "bottom_right")
          : option(media.position, BACKGROUND_POSITIONS, "center"),
        repeat: watermark ? "no-repeat" : option(media.repeat, BACKGROUND_REPEATS, "no-repeat"),
        blend_mode: option(media.blend_mode, BLEND_MODES, "normal"),
      };
    } else return;
    rules.push({
      match: rule.match, media: appearance, index,
      priority: number(rule.priority, -Infinity, Infinity, 0),
      eventMatch: usesEventFields(rule.match),
    });
  });
  rules.sort((a, b) => b.priority - a.priority || a.index - b.index);
  return { rules, badgeGap, maxBadges };
}

type MediaConfig = ReturnType<typeof normalizeDayMedia>;
export interface ResolvedDayMedia {
  badges: Badge[];
  background?: Background;
}

function withinSpan(
  event: CalendarEvent, day: Date, visibleStart: Date, visibleEnd: Date, mode: MediaBase["span_mode"],
): boolean {
  if (mode === "all_days") return true;
  const first = dateKey(visibleStart);
  const last = dateKey(visibleEnd);
  const start = event.all_day ? event.start : dateKey(new Date(event.start));
  const end = event.all_day ? new Date(event.end + "T00:00:00") : new Date(event.end);
  const inclusiveEnd = dateKey(new Date(end.getTime() - 1));
  const endpoint = mode === "first_day" ? (start < first ? first : start) : (inclusiveEnd > last ? last : inclusiveEnd);
  return dateKey(day) === endpoint;
}

export function resolveDayMedia(
  config: MediaConfig, day: Date, events: readonly CalendarEvent[], from: Date, to: Date, now = new Date(),
  managedDate = false,
): ResolvedDayMedia {
  const result: ResolvedDayMedia = { badges: [] };
  let backgroundPriority = -Infinity;
  for (const rule of config.rules) {
    // Local Dev seeds demonstration badges in this namespace. Managed dates use their own photo choices.
    if (managedDate && rule.media.type === "badge" && rule.media.source.startsWith("/local/aurora-fixtures/")) continue;
    const eligible = rule.media.span_mode === "all_days" ? events
      : events.filter((event) => withinSpan(event, day, from, to, rule.media.span_mode));
    const matches = rule.eventMatch
      ? eligible.some((event) => matchDayContext(rule.match, day, eligible, now, event))
      : matchDayContext(rule.match, day, eligible, now);
    if (!matches) continue;
    if (rule.media.type === "badge") {
      if (result.badges.length < config.maxBadges) result.badges.push(rule.media);
    } else if (rule.priority >= backgroundPriority) {
      result.background = rule.media;
      backgroundPriority = rule.priority;
    }
  }
  return result;
}
