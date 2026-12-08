// @vitest-environment-options {"settings":{"disableCSSFileLoading":true,"handleDisabledFileLoadingAsSuccess":true}}

import { afterEach, describe, expect, it } from "vitest";
import { AuroraCalendarCard, AuroraCalendarCardEditor } from "../../src/aurora-calendar-card";
import { AuroraCalendarMonth } from "../../src/calendar-month";
import { AuroraCalendarWeekBox } from "../../src/calendar-week-box";
import { AuroraCalendarTimeGrid } from "../../src/calendar-time";
import { t } from "../../src/localize";
import { CONFIG_DEFAULTS, type AuroraCalendarConfig } from "../../src/types";
import { loadFontStylesheet, normalizeTypography, resolveFontStylesheet } from "../../src/typography";

const config = { ...CONFIG_DEFAULTS, type: "custom:aurora-calendar-card", integration: "aurora_calendar" };
const stack = '"Atkinson Hyperlegible Next", Arial, sans-serif';
const eventConfig = {
  ...config, event_font_size: 18, event_font_family: stack, event_font_weight: 600,
  event_line_height: 1.1, event_letter_spacing: -0.2, event_time_font_size: 16,
  event_time_font_weight: 700, wrap_event_titles: true,
};

function rule(css: string, selector: string): string {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const matches = Array.from(css.matchAll(new RegExp(`^[ \\t]*${escaped}\\s*\\{([^}]+)\\}`, "gm")));
  expect(matches.length, selector).toBeGreaterThan(0);
  return matches.map((match) => match[1]).join("\n");
}

afterEach(() => {
  document.body.replaceChildren();
  document.head.querySelectorAll('link[rel="stylesheet"]').forEach((link) => link.remove());
});

describe("typography config", () => {
  it("publishes the numeric, family, and stylesheet defaults", () => {
    expect(CONFIG_DEFAULTS).toMatchObject({
      event_font_weight: 800,
      event_line_height: 1.18,
      event_letter_spacing: 0,
      event_time_font_size: 12,
      event_time_font_weight: 500,
      month_day_font_size: 27,
      month_day_font_weight: 800,
      month_day_font_family: "inherit",
      month_weekday_font_size: 11,
      month_weekday_font_weight: 600,
      month_weekday_font_family: "inherit",
      view_title_font_size: 23,
      view_title_font_weight: 800,
      view_title_font_family: "inherit",
      font_stylesheet_url: "",
    });
    expect(t("de-DE", "monthTypography")).toBe("Month typography");
  });

  it("clamps invalid YAML without losing arbitrary font stacks", () => {
    const normalized = normalizeTypography({
      ...eventConfig, event_font_weight: 980, event_line_height: -8, event_letter_spacing: 5,
      event_time_font_size: 0, event_time_font_weight: 650, month_day_font_size: Infinity,
      month_weekday_font_weight: 123, view_title_font_size: "garbage", font_stylesheet_url: "data:x",
    } as unknown as AuroraCalendarConfig);
    expect(normalized).toMatchObject({
      event_font_weight: 900, event_line_height: 1, event_letter_spacing: 2, event_time_font_size: 9,
      event_time_font_weight: 700, month_day_font_size: 27, month_weekday_font_weight: 400,
      view_title_font_size: 23, event_font_family: stack, font_stylesheet_url: "",
    });
  });
});

describe("rendered typography", () => {
  it.each([
    ["Month/Biweek", AuroraCalendarMonth, ".chip-title", ".chip-time"],
    ["Week", AuroraCalendarWeekBox, ".chip-title", ".chip-time"],
    ["Today/Next 7 Days", AuroraCalendarTimeGrid, ".ev-title", ".ev-time"],
  ] as const)("uses shared event variables in %s", async (_view, Component, title, time) => {
    const element = new Component();
    element.config = eventConfig;
    if (element instanceof AuroraCalendarMonth) {
      element.start = element.end = new Date(2026, 5, 1);
      element.currentMonth = 5;
      element.currentYear = 2026;
    }
    if (element instanceof AuroraCalendarTimeGrid) {
      element.days = [new Date(2026, 5, 1)];
      element.viewMode = "Today";
    }
    document.body.append(element);
    await element.updateComplete;
    const values = {
      "font-size": "18px", "font-family": stack, "font-weight": "600",
      "line-height": "1.1", "letter-spacing": "-0.2px", "time-font-size": "16px", "time-font-weight": "700",
    };
    for (const [name, value] of Object.entries(values)) {
      expect(element.style.getPropertyValue(`--aurora-event-${name}`)).toBe(value);
    }
    const css = Component.styles.cssText;
    for (const property of ["font-size", "font-family", "font-weight", "line-height", "letter-spacing"]) {
      expect(rule(css, title)).toContain(`${property}: var(--aurora-event-${property}`);
    }
    expect(rule(css, time)).toContain("font-size: var(--aurora-event-time-font-size)");
    expect(rule(css, time)).toContain("font-weight: var(--aurora-event-time-font-weight)");
    expect(rule(css, time)).toContain("font-family: var(--aurora-event-font-family");
    expect(rule(css, ".wrap-titles .aurora-event-chip [data-event-title]")).toContain("white-space: normal");
    if (element instanceof AuroraCalendarTimeGrid) {
      expect(rule(css, ".allday-chip")).toContain("font-weight: var(--aurora-event-font-weight)");
    } else {
      expect(rule(css, ".chip.all-day-chip")).toContain("font-size: var(--aurora-event-font-size)");
      expect(rule(css, ".wrap-titles .chip.all-day-chip")).toContain("height: auto");
    }
  });

  it("uses the configured families, sizes, and weights for Month labels and the range title", async () => {
    const month = new AuroraCalendarMonth();
    month.start = month.end = new Date(2026, 5, 1);
    month.currentMonth = 5;
    month.currentYear = 2026;
    month.config = {
      ...config, month_day_font_size: 30, month_day_font_weight: 700, month_day_font_family: stack,
      month_weekday_font_size: 12, month_weekday_font_weight: 500, month_weekday_font_family: "Georgia, serif",
    };
    const card = new AuroraCalendarCard();
    card.setConfig({ ...config, view_title_font_size: 28, view_title_font_weight: 600, view_title_font_family: stack });
    document.body.append(month, card);
    await Promise.all([month.updateComplete, card.updateComplete]);
    const groups = [
      [month, rule(AuroraCalendarMonth.styles.cssText, ".day-num"), "month-day", "30px", "700", stack],
      [month, rule(AuroraCalendarMonth.styles.cssText, ".col-header"), "month-weekday", "12px", "500", "Georgia, serif"],
      [card, rule(AuroraCalendarCard.styles.cssText, ".view-title"), "view-title", "28px", "600", stack],
    ] as const;
    for (const [host, css, group, size, weight, family] of groups) {
      for (const [property, value] of [["font-size", size], ["font-weight", weight], ["font-family", family]]) {
        const variable = `--aurora-${group}-${property}`;
        expect(css).toContain(`${property}: var(${variable}`);
        expect(host.style.getPropertyValue(variable)).toBe(value);
      }
    }
  });
});

describe("visual editor", () => {
  it("round-trips custom stacks and emits only valid typography values", async () => {
    const editor = new AuroraCalendarCardEditor();
    const families = {
      event_font_family: stack, month_day_font_family: '"Roboto Condensed", sans-serif',
      month_weekday_font_family: '"My Local Font", serif', view_title_font_family: '"Another Font", Arial',
    };
    editor.setConfig({ ...config, ...families });
    document.body.append(editor);
    await editor.updateComplete;
    const seen: AuroraCalendarConfig[] = [];
    editor.addEventListener("config-changed", (event) => seen.push((event as CustomEvent).detail.config));
    for (const [field, family] of Object.entries(families)) {
      expect(editor.shadowRoot!.querySelector<HTMLSelectElement>(`[name="${field}"]`)!.value).toBe("custom");
      expect(editor.shadowRoot!.querySelector<HTMLInputElement>(`[name="${field}_custom"]`)!.value).toBe(family);
    }
    const size = editor.shadowRoot!.querySelector<HTMLInputElement>('[name="event_time_font_size"]')!;
    size.value = "16";
    size.dispatchEvent(new Event("input"));
    expect(seen[0]).toMatchObject({ ...families, event_time_font_size: 16 });
    size.max = "100";
    size.value = "99";
    size.dispatchEvent(new Event("input"));
    expect(seen).toHaveLength(1);
    const font = editor.shadowRoot!.querySelector<HTMLInputElement>('[name="event_font_family_custom"]')!;
    font.value = '"Different Local Font", serif';
    font.dispatchEvent(new Event("change"));
    expect(seen[1].event_font_family).toBe(font.value);
  });

  it("exposes a custom stack field when a preset is active", async () => {
    const editor = new AuroraCalendarCardEditor();
    editor.setConfig(config);
    document.body.append(editor);
    await editor.updateComplete;
    const select = editor.shadowRoot!.querySelector<HTMLSelectElement>('[name="view_title_font_family"]')!;
    expect(select.value).toBe("inherit");
    select.value = "custom";
    select.dispatchEvent(new Event("change"));
    await editor.updateComplete;
    const stackInput = editor.shadowRoot!.querySelector<HTMLInputElement>('[name="view_title_font_family_custom"]')!;
    expect(stackInput.value).toBe("inherit");
  });
});

describe("font stylesheets", () => {
  it("accepts HTTPS and same-origin local URLs and rejects unsafe forms", () => {
    expect(resolveFontStylesheet("https://fonts.example.invalid/family.css")).toBe("https://fonts.example.invalid/family.css");
    expect(resolveFontStylesheet("/local/fonts/family.css")).toBe(`${location.origin}/local/fonts/family.css`);
    for (const url of ["javascript:alert(1)", "data:text/css,x", "file:///fonts.css", "http://fonts.example.invalid/x.css",
      "//fonts.example.invalid/x.css", "/local/../outside.css", "/local/%2foutside.css", "https://user:pass@example.invalid/x.css"]) {
      expect(resolveFontStylesheet(url)).toBeUndefined();
    }
  });

  it("deduplicates resolved URLs across cards and accepts a changed URL", async () => {
    const first = new AuroraCalendarCard();
    const second = new AuroraCalendarCard();
    first.setConfig({ ...config, font_stylesheet_url: "/local/fonts/family.css" });
    second.setConfig({ ...config, font_stylesheet_url: `${location.origin}/local/fonts/family.css#ignore` });
    document.body.append(first, second);
    await Promise.all([first.updateComplete, second.updateComplete]);
    expect(document.head.querySelectorAll('link[rel="stylesheet"]')).toHaveLength(1);
    first.setConfig({ ...config, font_stylesheet_url: "/local/fonts/other.css" });
    await first.updateComplete;
    expect(document.head.querySelectorAll('link[rel="stylesheet"]')).toHaveLength(2);
    loadFontStylesheet("javascript:alert(1)");
    expect(document.head.querySelectorAll('link[rel="stylesheet"]')).toHaveLength(2);
  });
});
