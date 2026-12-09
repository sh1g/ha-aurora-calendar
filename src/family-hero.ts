import { safeMediaSource } from "./day-media.js";
import { matchesEvent, type EventMatch } from "./style-rules.js";
import type { CalendarEvent } from "./types.js";

const DAY = 86_400_000;
const record = (value: unknown): Record<string, unknown> =>
  value && typeof value === "object" && !Array.isArray(value) ? value as Record<string, unknown> : {};
const bounded = (value: unknown, min: number, max: number, fallback: number) =>
  typeof value === "number" && Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : fallback;
const list = (value: unknown): unknown[] => Array.isArray(value) ? value : [];
const position = (value: unknown): string | undefined => {
  if (typeof value !== "string") return;
  const text = value.trim();
  const token = /^(?:center|top|bottom|left|right|(?:100|\d{1,2})(?:\.\d+)?%)$/;
  const parts = text.split(/\s+/);
  if (parts.length <= 2 && parts.every((part) => token.test(part)) &&
      (typeof CSS === "undefined" || CSS.supports("object-position", text))) return text;
};

interface HeroOverride {
  name: string;
  priority: number;
  scope: "day" | "week";
  match: EventMatch;
  image: string;
  position?: string;
}

export function normalizeHeroConfig(input: unknown) {
  const config = record(input);
  const rotation = record(config.rotation);
  const overlay = record(config.period_overlay);
  const min = bounded(config.min_height, 100, 1200, 260);
  const max = bounded(config.max_height, min, 1600, Math.max(min, 600));
  const proposedHeight = typeof config.height === "string" ? config.height.trim() : "";
  const height = /^(?:\d{1,4})(?:\.\d+)?(?:px|vh|dvh)$/.test(proposedHeight) ? proposedHeight : "32vh";
  const overrides = list(config.overrides).flatMap((value): HeroOverride[] => {
    const rule = record(value);
    const image = safeMediaSource(rule.image);
    if (!image || rule.enabled === false || !rule.match || rule.match !== record(rule.match)) return [];
    return [{
      name: typeof rule.name === "string" && rule.name.trim() ? rule.name.trim() : "Event photo",
      priority: bounded(rule.priority, -Infinity, Infinity, 0),
      scope: rule.scope === "day" ? "day" : "week",
      match: rule.match as EventMatch,
      image,
      position: position(rule.image_position),
    }];
  });
  return {
    height: `clamp(${min}px, ${height}, ${max}px)`,
    imageFit: config.image_fit === "contain" ? "contain" : "cover",
    imagePosition: position(config.image_position) ?? "center",
    transition: bounded(config.transition_ms, 0, 2000, 400),
    weekStart: rotation.week_start === "sunday" ? 0 : 1,
    images: list(rotation.images).map(safeMediaSource).filter((image): image is string => !!image),
    fallback: safeMediaSource(config.fallback_image),
    entities: [...new Set(list(config.entities).filter((entity): entity is string =>
      typeof entity === "string" && /^calendar\.[a-z0-9_]+$/.test(entity)))],
    overrides,
    debug: config.debug === true,
    caption: config.show_caption === true,
    periodOverlay: {
      enabled: overlay.enabled === true,
      source: "current" as const,
      format: overlay.format === "MMM yyyy" ? "MMM yyyy" : "MMMM yyyy",
      position: overlay.position === "bottom_center" || overlay.position === "bottom_right" ? overlay.position : "bottom_left",
      fontSize: bounded(overlay.font_size, 18, 64, 34),
      fontWeight: bounded(overlay.font_weight, 400, 900, 700),
    },
  };
}

type HeroConfig = ReturnType<typeof normalizeHeroConfig>;

export function formatHeroPeriod(overlay: HeroConfig["periodOverlay"], now: Date, locale?: string, zone?: string): string {
  const options: Intl.DateTimeFormatOptions = { month: overlay.format === "MMM yyyy" ? "short" : "long", year: "numeric" };
  try {
    return new Intl.DateTimeFormat(locale, { ...options, timeZone: zone }).format(now);
  } catch {
    return new Intl.DateTimeFormat(undefined, options).format(now);
  }
}
export interface HeroSelection {
  image: string;
  position: string;
  caption: string;
  diagnostic: string;
}

export function heroPeriod(now: Date, weekStart: number, requestedZone?: string) {
  let formatter: Intl.DateTimeFormat;
  try {
    formatter = new Intl.DateTimeFormat("en-US", { timeZone: requestedZone, year: "numeric", month: "numeric", day: "numeric" });
  } catch {
    formatter = new Intl.DateTimeFormat("en-US", { year: "numeric", month: "numeric", day: "numeric" });
  }
  const civilDay = (time: number) => {
    const parts = formatter.formatToParts(time);
    const part = (type: string) => Number(parts.find((item) => item.type === type)?.value);
    return Date.UTC(part("year"), part("month") - 1, part("day")) / DAY;
  };
  const midnight = (day: number) => {
    // Find the first instant of the civil date, including daylight-saving changes.
    let lo = (day - 2) * 86400;
    let hi = (day + 2) * 86400;
    while (lo < hi) {
      const mid = Math.floor((lo + hi) / 2);
      if (civilDay(mid * 1000) < day) lo = mid + 1;
      else hi = mid;
    }
    return new Date(lo * 1000);
  };
  const day = civilDay(now.getTime());
  const week = day - (new Date(day * DAY).getUTCDay() - weekStart + 7) % 7;
  // A continuous civil-week index advances once across year boundaries, including a week 53.
  const index = Math.floor((week + (4 - weekStart + 7) % 7) / 7);
  const midpoint = new Date((week + (4 - weekStart + 7) % 7) * DAY);
  const year = midpoint.getUTCFullYear();
  const january = Date.UTC(year, 0, 4) / DAY;
  const firstWeek = january - (new Date(january * DAY).getUTCDay() - weekStart + 7) % 7;
  return {
    day, week, index,
    label: `Week ${1 + Math.floor((week - firstWeek) / 7)}`,
    start: midnight(week), end: midnight(week + 7),
    today: midnight(day), nextDay: midnight(day + 1),
  };
}

export function selectHero(config: HeroConfig, period: ReturnType<typeof heroPeriod>, events: CalendarEvent[], now = new Date(),
  manualMonth?: { start: Date; end: Date }): HeroSelection | undefined {
  const overlaps = (event: CalendarEvent, scope: HeroOverride["scope"]) => {
    if (manualMonth) {
      if (scope === "day") return false;
      const boundary = (date: Date) => event.all_day
        ? Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) : date.getTime();
      return Date.parse(event.start) < boundary(manualMonth.end) && Date.parse(event.end) > boundary(manualMonth.start);
    }
    const today = scope === "day";
    const start = event.all_day ? (today ? period.day : period.week) * DAY : (today ? period.today : period.start).getTime();
    const end = event.all_day ? (today ? period.day + 1 : period.week + 7) * DAY : (today ? period.nextDay : period.end).getTime();
    return Date.parse(event.start) < end && Date.parse(event.end) > start;
  };
  for (const scope of ["day", "week"] as const) {
    let winner: HeroOverride | undefined;
    for (const rule of config.overrides) {
      if (rule.scope === scope && (!winner || rule.priority >= winner.priority) &&
          events.some((event) => overlaps(event, scope) && matchesEvent(rule.match, event, now))) winner = rule;
    }
    if (winner) return {
      image: winner.image, position: winner.position ?? config.imagePosition,
      caption: winner.name, diagnostic: `${winner.name} • override`,
    };
  }
  if (config.images.length) {
    const i = ((period.index % config.images.length) + config.images.length) % config.images.length;
    return { image: config.images[i], position: config.imagePosition, caption: "This Week",
      diagnostic: `${period.label} • rotation ${i + 1}/${config.images.length}` };
  }
  return config.fallback ? heroFallback(config.fallback, config.imagePosition) : undefined;
}

export function heroFallback(image: string, position: string): HeroSelection {
  return { image, position, caption: "This Week", diagnostic: "Fallback photo" };
}
