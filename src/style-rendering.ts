import { css, html } from "lit";
import { contrastText, shadeColor } from "./color-utils.js";
import { resolveEventStyle, safeColor, type DayAppearance, type EventAppearance } from "./style-rules.js";
import type { CalendarEvent } from "./types.js";

export function eventAppearanceMap(events: readonly CalendarEvent[], rules: unknown, now = new Date()) {
  return new Map(events.map((event) => [event, resolveEventStyle(rules, event, now)]));
}

export function eventChipStyle(event: CalendarEvent, appearance: EventAppearance = {}) {
  const color = safeColor(event.color) ?? "#3b82f6";
  const background = appearance.background_color ?? color;
  return {
    "--aurora-chip-bg": background,
    "--aurora-chip-fg": appearance.font_color ?? contrastText(background),
    "--aurora-rule-font-size": appearance.font_size === undefined ? undefined : `${appearance.font_size}px`,
    "--aurora-chip-border-color": appearance.accent_color ?? appearance.border_color ?? shadeColor(color, -32),
    "--aurora-rule-border-width": appearance.border_width === undefined ? undefined : `${appearance.border_width}px`,
    "--aurora-rule-radius": appearance.border_radius === undefined ? undefined : `${appearance.border_radius}px`,
    "--aurora-rule-opacity": appearance.opacity,
    // If both colors are provided, retain the left accent and outline the remaining edges.
    "box-shadow": appearance.accent_color && appearance.border_color
      ? `inset 0 0 0 1px ${appearance.border_color}` : undefined,
  };
}

export function cornerIconClass(appearance?: EventAppearance): string {
  return appearance?.icon && appearance.icon_position === "corner" ? "has-corner-icon" : "";
}

export function eventTitle(title: string, appearance?: EventAppearance) {
  if (!appearance?.icon) return title;
  return html`<ha-icon
    class="aurora-style-icon ${appearance.icon_position === "corner" ? "corner" : "before-title"}"
    icon=${appearance.icon} aria-hidden="true"
  ></ha-icon>${title}`;
}

export function dayCellStyle(appearance: DayAppearance, eventColor?: string) {
  const color = appearance.background_color === "auto"
    ? safeColor(eventColor) : appearance.background_color;
  const strength = appearance.background_opacity ?? (appearance.background_color === "auto" ? 0.12 : 1);
  return {
    "--aurora-day-tint": color ? `color-mix(in srgb, ${color} ${strength * 100}%, transparent)` : undefined,
    "--aurora-day-border": appearance.border_color,
    "--aurora-day-border-width": appearance.border_width === undefined
      ? undefined : `${appearance.border_width}px`,
    opacity: appearance.opacity,
  };
}

export const eventAppearanceCss = css`
  .aurora-event-chip {
    opacity: var(--aurora-rule-opacity, 1);
  }
  .aurora-event-chip.has-corner-icon {
    padding-inline-start: max(25px, 1.6em);
  }
  .aurora-event-chip [data-event-title] {
    font-size: var(--aurora-fitted-title-size, var(--aurora-rule-font-size, var(--aurora-event-font-size)));
  }
  .wrap-titles .aurora-event-chip [data-event-title] {
    white-space: normal;
    word-break: normal;
    overflow-wrap: normal;
    hyphens: none;
    overflow: hidden;
  }
  .aurora-style-icon {
    --mdc-icon-size: 1em;
    color: inherit;
    pointer-events: none;
  }
  .aurora-style-icon.before-title {
    display: inline-block;
    width: 1em;
    height: 1em;
    vertical-align: -0.12em;
    margin-inline-end: 0.25em;
  }
  .aurora-style-icon.corner {
    position: absolute;
    inset-inline-start: 0.4em;
    inset-block-start: 0.2em;
  }
`;
