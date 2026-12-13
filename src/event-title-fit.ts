import type { ReactiveController, ReactiveControllerHost } from "lit";
import type { AuroraCalendarConfig } from "./types.js";

export function titleFitMinimum(normalMin: number, max: number, threshold: number, width: number): number {
  return width > 1 && width < threshold ? 1 : Math.min(normalMin, max);
}

export function fitTitleSize(
  title: string, width: number, min: number, max: number, hasInlineIcon: boolean,
  measure: (word: string, size: number) => number,
): number {
  const words = title.trim().split(/\s+/u);
  for (let size = max; size > min; size--) {
    if (words.every((word, index) =>
      measure(word, size) + (index === 0 && hasInlineIcon ? size * 1.25 : 0) <= width,
    )) return size;
  }
  return min;
}

/** Measures rendered title boxes together after layout, then applies one size per title. */
export class EventTitleFit implements ReactiveController {
  private observer?: ResizeObserver;
  private observedWidths = new Map<Element, number>();
  private layout?: Element;
  private hasFittedTitles = false;
  private frame?: number;
  private canvas?: CanvasRenderingContext2D | null;
  // Glyph measurements are layout-independent. Fitted sizes are never cached.
  private wordWidths = new Map<string, number>();

  constructor(
    private host: ReactiveControllerHost & HTMLElement & { config: AuroraCalendarConfig },
    private layoutSelector: string,
    private additionalTargets: string,
    private afterFit?: () => void,
  ) {
    host.addController(this);
  }

  hostConnected(): void {
    if (typeof ResizeObserver !== "undefined") {
      this.observer = new ResizeObserver(this.onResize);
      this.observeLayout();
    }
    this.host.ownerDocument.fonts?.addEventListener("loadingdone", this.onFontsLoaded);
    this.schedule();
  }

  hostDisconnected(): void {
    this.observer?.disconnect();
    this.observer = undefined;
    this.observedWidths.clear();
    this.layout = undefined;
    this.wordWidths.clear();
    this.host.ownerDocument.fonts?.removeEventListener("loadingdone", this.onFontsLoaded);
    if (this.frame !== undefined) cancelAnimationFrame(this.frame);
    this.frame = undefined;
  }

  hostUpdated(): void {
    this.observeLayout();
    this.schedule();
  }

  private observeLayout(): void {
    const root = this.host.shadowRoot;
    this.layout = root?.querySelector(this.layoutSelector) ?? undefined;
    const observer = this.observer;
    if (!observer) return;
    const targets = new Set<Element>([
      this.host,
      ...Array.from(root?.querySelectorAll(this.additionalTargets) ?? []),
    ]);
    if (this.layout) targets.add(this.layout);
    for (const target of this.observedWidths.keys()) {
      if (!targets.has(target)) {
        observer.unobserve(target);
        this.observedWidths.delete(target);
      }
    }
    for (const target of targets) {
      if (!this.observedWidths.has(target)) {
        this.observedWidths.set(target, NaN);
        observer.observe(target);
      }
    }
  }

  private onResize = (entries: ResizeObserverEntry[]): void => {
    let changed = false;
    for (const { target, contentRect } of entries) {
      const previous = this.observedWidths.get(target);
      if (previous === undefined) continue;
      const width = contentRect.width;
      // Keep the last accepted width so fractional jitter is ignored but real changes accumulate.
      if (Math.abs(width - previous) < 1 && (width > 1) === (previous > 1)) continue;
      this.observedWidths.set(target, width);
      changed = true;
    }
    if (changed && this.host.config?.event_font_auto_fit) this.schedule();
  };

  private onFontsLoaded = (): void => {
    this.wordWidths.clear();
    this.schedule();
  };

  schedule = (): void => {
    if (this.frame === undefined && this.host.isConnected) {
      this.frame = requestAnimationFrame(() => {
        this.frame = undefined;
        this.fitTitles();
        this.afterFit?.();
      });
    }
  };

  private fitTitles(): void {
    const config = this.host.config;
    const root = this.host.shadowRoot;
    if (!config || !root) return;
    if (!config.event_font_auto_fit) {
      if (this.hasFittedTitles) {
        root.querySelectorAll<HTMLElement>("[data-event-title]").forEach((title) => {
          title.style.removeProperty("--aurora-fitted-title-size");
        });
        this.hasFittedTitles = false;
      }
      return;
    }
    const titles = Array.from(root.querySelectorAll<HTMLElement>("[data-event-title]"));
    this.canvas ??= this.host.ownerDocument.createElement("canvas").getContext("2d");
    const canvas = this.canvas;
    if (!canvas) return;
    const layoutWidth = this.layout ? this.observedWidths.get(this.layout) ?? this.layout.clientWidth : 0;
    const sizes = titles.map((title) => {
      const style = getComputedStyle(title);
      // The title box already excludes chip borders, padding, and reserved avatar/overlay space.
      const width = title.clientWidth - (parseFloat(style.paddingLeft) || 0) - (parseFloat(style.paddingRight) || 0);
      if (width <= 1) return undefined;
      const chip = title.closest<HTMLElement>(".aurora-event-chip");
      const styledMax = parseFloat(chip?.style.getPropertyValue("--aurora-rule-font-size") ?? "");
      const max = styledMax || config.event_font_size;
      const min = titleFitMinimum(config.event_font_min_size, max, config.event_font_unbounded_below_width, layoutWidth);
      return fitTitleSize(title.dataset.eventTitle ?? "", width, min, max,
        title.querySelector(".before-title") !== null, (word, size) => {
          const font = `${style.fontStyle || "normal"} ${style.fontWeight || "400"} ${size}px ${style.fontFamily || "sans-serif"}`;
          const spacing = style.letterSpacing === "normal" ? "0px" : style.letterSpacing || "0px";
          const key = JSON.stringify([font, spacing, word]);
          const cached = this.wordWidths.get(key);
          if (cached !== undefined) return cached;
          canvas.font = font;
          if ("letterSpacing" in canvas) canvas.letterSpacing = spacing;
          const measured = canvas.measureText(word).width +
            ("letterSpacing" in canvas ? 0 : (parseFloat(spacing) || 0) * [...word].length);
          if (this.wordWidths.size >= 2048) this.wordWidths.clear();
          this.wordWidths.set(key, measured);
          return measured;
        });
    });
    titles.forEach((title, index) => {
      const size = sizes[index];
      if (size === undefined) return;
      this.hasFittedTitles = true;
      const value = `${size}px`;
      if (title.style.getPropertyValue("--aurora-fitted-title-size") !== value) {
        title.style.setProperty("--aurora-fitted-title-size", value);
      }
    });
  }
}
