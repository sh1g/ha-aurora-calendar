import { CONFIG_DEFAULTS, type AuroraCalendarConfig } from "./types.js";

export const TYPOGRAPHY_RANGES = {
  event_font_size: [11, 24, 1],
  event_font_min_size: [10, 24, 1],
  event_font_weight: [400, 900, 100],
  event_line_height: [1, 1.5, 0.05],
  event_letter_spacing: [-1, 2, 0.1],
  event_time_font_size: [9, 24, 1],
  event_time_font_weight: [400, 800, 100],
  month_day_font_size: [18, 40, 1],
  month_day_font_weight: [400, 900, 100],
  month_weekday_font_size: [8, 20, 1],
  month_weekday_font_weight: [400, 900, 100],
  view_title_font_size: [16, 36, 1],
  view_title_font_weight: [400, 900, 100],
} as const;

export type TypographyNumber = keyof typeof TYPOGRAPHY_RANGES;
const FAMILY_FIELDS = [
  "event_font_family", "month_day_font_family", "month_weekday_font_family", "view_title_font_family",
] as const;
export type TypographyFamily = typeof FAMILY_FIELDS[number];
const NUMBER_FIELDS = Object.keys(TYPOGRAPHY_RANGES) as TypographyNumber[];
const STYLE_FIELDS = [...NUMBER_FIELDS, ...FAMILY_FIELDS];

export function normalizeTypography(config: AuroraCalendarConfig): AuroraCalendarConfig {
  const result = { ...config };
  for (const field of NUMBER_FIELDS) {
    const raw: unknown = config[field];
    const value = typeof raw === "number" || (typeof raw === "string" && raw.trim()) ? Number(raw) : NaN;
    const [min, max, step] = TYPOGRAPHY_RANGES[field];
    // YAML can supply intermediate decimal values, including the 1.18 default.
    const clamped = Math.min(max, Math.max(min, value));
    result[field] = Number.isFinite(value)
      ? (step >= 1 ? min + Math.round((clamped - min) / step) * step : clamped)
      : CONFIG_DEFAULTS[field];
  }
  for (const field of FAMILY_FIELDS) {
    result[field] = typeof config[field] === "string" && config[field].trim()
      ? config[field] : CONFIG_DEFAULTS[field];
  }
  result.event_font_auto_fit = config.event_font_auto_fit === true;
  const rawBreakpoint: unknown = config.event_font_unbounded_below_width;
  const breakpoint = typeof rawBreakpoint === "number" || typeof rawBreakpoint === "string"
    ? Number(rawBreakpoint) : NaN;
  result.event_font_unbounded_below_width = Number.isFinite(breakpoint)
    ? Math.min(4000, Math.max(0, breakpoint)) : 0;
  result.event_font_min_size = Math.min(result.event_font_min_size, result.event_font_size);
  result.font_stylesheet_url = typeof config.font_stylesheet_url === "string" &&
    resolveFontStylesheet(config.font_stylesheet_url) ? config.font_stylesheet_url.trim() : "";
  return result;
}

export function applyTypography(element: HTMLElement, config: AuroraCalendarConfig, prefix: "event_" | "month_" | "view_title_"): void {
  for (const field of STYLE_FIELDS) {
    if (!field.startsWith(prefix) || field === "event_font_min_size") continue;
    const unit = field.endsWith("_size") || field === "event_letter_spacing" ? "px" : "";
    element.style.setProperty(`--aurora-${field.replace(/_/g, "-")}`, `${config[field]}${unit}`);
  }
}

export function resolveFontStylesheet(value: string): string | undefined {
  const input = value.trim();
  if (/[\\\u0000-\u001f\u007f]/.test(input)) return;
  try {
    const local = input.startsWith("/local/");
    if (!local && !/^https:\/\//i.test(input)) return;
    const url = local ? new URL(input, document.location.origin) : new URL(input);
    if (url.username || url.password) return;
    if (!local && url.protocol !== "https:") return;
    if (local && (url.origin !== document.location.origin || !url.pathname.startsWith("/local/") ||
      /%(?:2f|5c|25)/i.test(url.pathname))) return;
    url.hash = "";
    return url.href;
  } catch {
    return;
  }
}

export function loadFontStylesheet(value: string): void {
  const href = resolveFontStylesheet(value);
  if (!href || Array.from(document.querySelectorAll<HTMLLinkElement>('link[rel~="stylesheet"]'))
    .some((link) => link.href === href)) return;
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = href;
  link.referrerPolicy = "no-referrer";
  document.head.append(link);
}
