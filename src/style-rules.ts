import { eventHasConcluded } from "./event-utils.js";
import type { CalendarEvent } from "./types.js";

export type TextMatch = string | { exact?: string; contains?: string; regex?: string };
interface Logic<T> { any?: T[]; all?: T[]; and?: T[]; not?: T }
export interface EventMatch extends Logic<EventMatch> {
  calendar?: TextMatch; title?: TextMatch; description?: TextMatch; location?: TextMatch;
  all_day?: boolean; past?: boolean;
}
export interface DayMatch extends Logic<DayMatch> {
  today?: boolean; past?: boolean; future?: boolean; weekend?: boolean; weekday?: boolean;
  day_of_week?: number | string | (number | string)[];
  has_event?: boolean | EventMatch; no_event?: boolean | EventMatch;
}
export interface EventAppearance {
  font_size?: number;
  background_color?: string; font_color?: string; opacity?: number; border_color?: string;
  border_width?: number; border_radius?: number; accent_color?: string; icon?: string;
  icon_position?: "before_title" | "corner"; hide?: boolean; hide_time?: boolean;
}
export interface DayAppearance {
  background_color?: string; background_opacity?: number; opacity?: number;
  border_color?: string; border_width?: number;
}
type Rule<M, S> = { id?: string; name?: string; enabled?: boolean; priority?: number; match: M; style: S };
export type AuroraEventStyleRule = Rule<EventMatch, EventAppearance & { color?: string }>;
export type AuroraDayStyleRule = Rule<DayMatch, DayAppearance>;

type MatchResult = boolean | undefined;
type FieldMatcher = (key: string, value: unknown, depth: number) => MatchResult;
const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

function matchRule(rule: unknown, field: FieldMatcher, depth = 0): MatchResult {
  if (depth > 12 || !isRecord(rule)) return undefined;
  let matches = true;
  for (const [key, value] of Object.entries(rule)) {
    let result: MatchResult;
    if (key === "any" || key === "all" || key === "and") {
      if (!Array.isArray(value) || value.length === 0) return undefined;
      const results = value.map((child) => matchRule(child, field, depth + 1));
      if (results.includes(undefined)) return undefined;
      result = key === "any" ? results.some(Boolean) : results.every(Boolean);
    } else if (key === "not") {
      const nested = matchRule(value, field, depth + 1);
      result = nested === undefined ? undefined : !nested;
    } else {
      result = field(key, value, depth);
    }
    if (result === undefined) return undefined;
    matches &&= result;
  }
  return matches;
}

function matchText(text: string, query: unknown): MatchResult {
  const lower = text.toLowerCase();
  if (typeof query === "string") return lower.includes(query.toLowerCase());
  if (!isRecord(query) || !Object.keys(query).length) return undefined;
  let matches = true;
  for (const [key, value] of Object.entries(query)) {
    if (typeof value !== "string") return undefined;
    if (key === "exact") matches = lower === value.toLowerCase() && matches;
    else if (key === "contains") matches = lower.includes(value.toLowerCase()) && matches;
    else if (key === "regex") {
      // Bound inputs and reject backreferences and quantified groups.
      if (value.length > 128 || /\\[1-9]|\)[*+?{]/.test(value) ||
          (value.match(/[*+{]/g)?.length ?? 0) > 3) return undefined;
      try {
        matches = new RegExp(value, "i").test(text.slice(0, 1024)) && matches;
      } catch {
        return undefined;
      }
    } else return undefined;
  }
  return matches;
}

function booleanMatch(expected: unknown, actual: boolean): MatchResult {
  return typeof expected === "boolean" ? expected === actual : undefined;
}

function eventField(key: string, value: unknown, event: CalendarEvent, now: Date): MatchResult {
    switch (key) {
      case "calendar": return matchText(event.calendarEntity, value);
      case "title": return matchText(event.title, value);
      case "description": return matchText(event.description ?? "", value);
      case "location": return matchText(event.location ?? "", value);
      case "all_day": return booleanMatch(value, event.all_day);
      case "past": return booleanMatch(value, eventHasConcluded(event, now));
      default: return undefined;
    }
}

function matchEvent(rule: unknown, event: CalendarEvent, now: Date, depth = 0): MatchResult {
  return matchRule(rule, (key, value) => eventField(key, value, event, now), depth);
}

export function matchesEvent(rule: EventMatch, event: CalendarEvent, now = new Date()): boolean {
  return matchEvent(rule, event, now) === true;
}

const WEEKDAYS = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];

function weekdayIndex(value: unknown): number {
  if (typeof value === "number" && Number.isInteger(value) && value >= 0 && value <= 6) return value;
  if (typeof value !== "string") return -1;
  const name = value.trim().toLowerCase();
  return WEEKDAYS.findIndex((day) => name === day || name === day.slice(0, 3));
}

export function matchesDay(rule: DayMatch, day: Date, events: readonly CalendarEvent[], now = new Date()): boolean {
  return matchDayContext(rule, day, events, now);
}

export function matchDayContext(
  rule: unknown, day: Date, events: readonly CalendarEvent[], now: Date, event?: CalendarEvent,
): boolean {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const date = new Date(day.getFullYear(), day.getMonth(), day.getDate()).getTime();
  const weekday = day.getDay();
  const weekend = weekday === 0 || weekday === 6;
  return matchRule(rule, (key, value, depth) => {
    switch (key) {
      case "today": return booleanMatch(value, date === today);
      case "past": return event ? eventField(key, value, event, now) : booleanMatch(value, date < today);
      case "future": return booleanMatch(value, date > today);
      case "weekend": return booleanMatch(value, weekend);
      case "weekday": return booleanMatch(value, !weekend);
      case "day_of_week": {
        const days = (Array.isArray(value) ? value : [value]).map(weekdayIndex);
        return days.length && !days.includes(-1) ? days.includes(weekday) : undefined;
      }
      case "has_event":
      case "no_event": {
        const none = key === "no_event";
        if (typeof value === "boolean") return booleanMatch(value, none ? events.length === 0 : events.length > 0);
        if (!isRecord(value)) return undefined;
        const results = events.map((event) => matchEvent(value, event, now, depth + 1));
        if (results.includes(undefined)) return undefined;
        return results.some(Boolean) !== none;
      }
      default: return event ? eventField(key, value, event, now) : undefined;
    }
  }) === true;
}

export function safeColor(value: unknown): string | undefined {
  if (typeof value !== "string") return;
  const color = value.trim();
  if (/^#(?:[\da-f]{3}|[\da-f]{6}|[\da-f]{8})$/i.test(color) ||
      /^var\(--[a-z][\w-]*\)$/i.test(color)) return color;
  if (/^(?:[a-z]+|(?:rgb|rgba|hsl|hsla)\([\d.%, /+-]+\))$/i.test(color) &&
      !/^(inherit|initial|unset|revert)$/i.test(color) &&
      typeof CSS !== "undefined" && CSS.supports("color", color)) return color;
}

function bounded(value: unknown, max: number): number | undefined {
  if (typeof value === "number" && Number.isFinite(value)) return Math.max(0, Math.min(max, value));
}

function defined<T extends object>(style: T): T {
  return Object.fromEntries(Object.entries(style).filter(([, value]) => value !== undefined)) as T;
}

export function sanitizeEventStyle(style: unknown): EventAppearance {
  if (!isRecord(style)) return {};
  const fontSize = bounded(style.font_size, 24);
  return defined({
    font_size: fontSize === undefined ? undefined : Math.max(11, Math.round(fontSize)),
    background_color: safeColor(style.background_color) ?? safeColor(style.color),
    font_color: safeColor(style.font_color),
    opacity: bounded(style.opacity, 1),
    border_color: safeColor(style.border_color),
    border_width: bounded(style.border_width, 8),
    border_radius: bounded(style.border_radius, 32),
    accent_color: safeColor(style.accent_color),
    icon: typeof style.icon === "string" && /^mdi:[a-z0-9-]+$/.test(style.icon) ? style.icon : undefined,
    icon_position: style.icon_position === "before_title" || style.icon_position === "corner"
      ? style.icon_position : undefined,
    hide: typeof style.hide === "boolean" ? style.hide : undefined,
    hide_time: typeof style.hide_time === "boolean" ? style.hide_time : undefined,
  });
}

export function sanitizeDayStyle(style: unknown): DayAppearance {
  if (!isRecord(style)) return {};
  return defined({
    background_color: style.background_color === "auto" ? "auto" : safeColor(style.background_color),
    background_opacity: bounded(style.background_opacity, 1),
    opacity: bounded(style.opacity, 1),
    border_color: safeColor(style.border_color),
    border_width: bounded(style.border_width, 8),
  });
}

function priority(rule: Record<string, unknown>): number {
  return typeof rule.priority === "number" && Number.isSafeInteger(rule.priority) ? rule.priority : 0;
}

function resolveStyle<S extends object>(
  rules: unknown, matches: (match: unknown) => boolean, sanitize: (style: unknown) => S,
): Partial<S> {
  if (!Array.isArray(rules)) return {};
  const matching = rules.filter(isRecord).filter((rule) => rule.enabled !== false && matches(rule.match))
    .sort((a, b) => priority(b) - priority(a));
  const result: Partial<S> = {};
  // Apply weakest first. Stable sorting plus reversal gives earlier ties precedence.
  for (const rule of matching.reverse()) {
    Object.assign(result, sanitize(rule.style));
  }
  return result;
}

export function resolveEventStyle(rules: unknown, event: CalendarEvent, now = new Date()): EventAppearance {
  return {
    ...sanitizeEventStyle({ icon: event.appearanceIcon, icon_position: event.appearanceIcon ? "before_title" : undefined }),
    ...resolveStyle(rules, (rule) => matchEvent(rule, event, now) === true, sanitizeEventStyle),
  };
}

export function resolveDayStyle(
  rules: unknown, day: Date, events: readonly CalendarEvent[], now = new Date(),
): DayAppearance {
  return resolveStyle(rules, (rule) => matchesDay(rule as DayMatch, day, events, now), sanitizeDayStyle);
}
