import { css, html, nothing } from "lit";
import { keyed } from "lit/directives/keyed.js";
import { ref } from "lit/directives/ref.js";
import { styleMap } from "lit/directives/style-map.js";
import type { Badge, Background } from "./day-media.js";

function markCachedImage(element?: Element): void {
  if (element instanceof HTMLImageElement && element.complete && element.naturalWidth > 0) {
    element.parentElement?.setAttribute("data-loaded", "");
  }
}

export function renderDayBackground(media?: Background) {
  if (!media) return nothing;
  const watermark = media.render_mode === "watermark";
  const align = media.position.includes("top") ? "start" : media.position.includes("bottom") ? "end" : "center";
  const justify = media.position.includes("left") ? "start" : media.position.includes("right") ? "end" : "center";
  return keyed(media.source, html`<div class="day-media-background" aria-hidden="true"
    data-mode=${media.render_mode} style=${styleMap({ mixBlendMode: media.blend_mode, opacity: media.opacity })}>
    <span class="day-media-image" style=${styleMap({
      "--day-media-image": `url(${JSON.stringify(media.source)})`,
      "--day-media-scale": watermark ? `${media.scale}%` : "100%",
      alignSelf: watermark ? align : undefined,
      justifySelf: watermark ? justify : undefined,
      backgroundPosition: watermark ? "center" : media.position,
      backgroundSize: media.size,
      backgroundRepeat: media.repeat,
    })}></span><img hidden alt="" src=${media.source}
    @load=${(event: Event) => (event.currentTarget as HTMLImageElement).parentElement?.setAttribute("data-loaded", "")}
    ${ref(markCachedImage)}
  ></div>`);
}

export function renderDayBadges(badges: readonly Badge[], edge: "top" | "bottom", gap: number) {
  const group = (side: "left" | "right") => badges.filter((badge) => badge.position === `${edge}_${side}`)
    .map((badge) => keyed(badge.source, html`<img class="day-media-badge" alt="" src=${badge.source}
      @error=${(event: Event) => { (event.currentTarget as HTMLImageElement).hidden = true; }}
      style=${styleMap({
        "--day-media-badge-size": `${badge.size}px`,
        opacity: badge.opacity,
        borderRadius: badge.shape === "circle" ? "50%" : badge.shape === "rounded" ? "8px" : "0",
        borderWidth: `${badge.border_width}px`,
        borderColor: badge.border_color,
        objectFit: badge.object_fit,
        marginLeft: `${Math.max(0, badge.offset_x)}px`,
        marginRight: `${Math.max(0, -badge.offset_x)}px`,
        marginTop: `${Math.max(0, badge.offset_y)}px`,
        marginBottom: `${Math.max(0, -badge.offset_y)}px`,
      })}
    >`));
  const left = group("left");
  const right = group("right");
  if (!left.length && !right.length) return nothing;
  return html`<div class="day-media-badges ${edge}" aria-hidden="true" style=${styleMap({ gap: `${gap}px` })}>
    ${left}${left.length && right.length ? html`<span></span>` : nothing}${right.length && !left.length ? html`<span></span>` : nothing}${right}
  </div>`;
}

export const dayMediaCss = css`
  .cell.has-day-media { isolation: isolate; }
  .cell.has-day-media::before { z-index: -1; }
  .day-media-background {
    position: absolute;
    inset: 0;
    z-index: -2;
    display: grid;
    grid-template: minmax(0, 1fr) / minmax(0, 1fr);
    overflow: hidden;
    pointer-events: none;
  }
  .day-media-image {
    width: 100%;
    height: 100%;
  }
  .day-media-background[data-mode="watermark"] .day-media-image {
    width: clamp(min(12px, 100%), var(--day-media-scale), 100%);
    height: clamp(min(12px, 100%), var(--day-media-scale), 100%);
  }
  .day-media-background[data-loaded] .day-media-image { background-image: var(--day-media-image); }
  .day-meta.has-top-badges:not(.has-weather) {
    display: flex;
    align-items: center;
    column-gap: 2px;
  }
  .day-meta.has-top-badges .day-num { flex: none; }
  .day-media-badges {
    display: flex;
    align-items: center;
    min-width: 0;
    flex: 1;
    overflow: hidden;
    pointer-events: none;
  }
  .day-meta.has-weather .day-media-badges { margin-top: 4px; }
  .day-media-badges.bottom { flex: none; margin-top: 2px; }
  .day-media-badges > span { flex: 1; }
  .day-media-badge {
    display: block;
    width: var(--day-media-badge-size);
    height: auto;
    aspect-ratio: 1;
    min-width: 0;
    max-width: 100%;
    box-sizing: border-box;
    border-style: solid;
  }
  .day-media-badge[hidden] { display: none; }
`;
