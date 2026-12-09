import { html } from "lit";
import {
  BACKGROUND_POSITIONS, BACKGROUND_REPEATS, BACKGROUND_SIZES, BADGE_POSITIONS, BADGE_SHAPES,
  BLEND_MODES, DEFAULT_WATERMARK_OPACITY, NEW_DAY_IMAGE_OPACITY, OBJECT_FITS, SPAN_MODES, WATERMARK_POSITIONS,
  dayImageOpacity, type DayMediaRule,
} from "./day-media.js";

export function dayImageOpacityControl(value: number, update: (opacity: number) => void) {
  const percent = Math.round(value * 10000) / 100;
  return html`<label class="selector-control"><span>Opacity <output>${percent}%</output></span>
    <input type="range" min="0" max="100" step="1" .value=${String(Math.round(percent))}
      @input=${(event: Event) => update((event.target as HTMLInputElement).valueAsNumber / 100)}>
  </label>`;
}

type ImageEditor = (media: DayMediaRule["media"], change: (source?: string) => void) => unknown;

export function renderDayMediaEditor(rules: DayMediaRule[], update: (rules: DayMediaRule[]) => void, imageEditor?: ImageEditor,
  backgroundOpacity?: number) {
  return html`<section class="editor-section">
    <h3>Day Media</h3>
    ${rules.map((rule, index) => {
      if (!rule || typeof rule !== "object" || !rule.media) return html`
        <button type="button" @click=${() => update(rules.filter((_, i) => i !== index))}>Remove invalid rule</button>`;
      const media = rule.media;
      const watermark = media.type === "background" && media.render_mode !== "fill";
      const display = media.type === "badge" ? "badge" : watermark ? "watermark" : "fill";
      const opacity = dayImageOpacity(media.opacity, display === "badge" ? 1
        : dayImageOpacity(backgroundOpacity, watermark ? DEFAULT_WATERMARK_OPACITY : 0.08));
      const replace = (next: DayMediaRule) => update(rules.map((item, i) => i === index ? next : item));
      const field = (key: string, value: unknown) => replace({ ...rule, media: { ...media, [key]: value } });
      const textField = (label: string, key: string, value = "") => html`<label class="selector-control">
        <span>${label}</span><input .value=${value} @change=${(e: Event) => field(key, (e.target as HTMLInputElement).value)}>
      </label>`;
      const numeric = (label: string, key: string, value: number, min: number, max: number, step = 1) => html`<label class="selector-control">
        <span>${label}</span><input type="number" min=${min} max=${max} step=${step} .value=${String(value)}
          @change=${(e: Event) => {
            const input = e.target as HTMLInputElement;
            if (input.validity.valid && Number.isFinite(input.valueAsNumber)) field(key, input.valueAsNumber);
            else input.reportValidity();
          }}>
      </label>`;
      const select = (label: string, key: string, value: string, values: readonly string[]) => html`<label class="selector-control">
        <span>${label}</span><select @change=${(e: Event) => field(key, (e.target as HTMLSelectElement).value)}>
          ${values.map((choice) => html`<option value=${choice} ?selected=${value === choice}>${choice.replace(/_/g, " ")}</option>`)}
        </select>
      </label>`;
      return html`<fieldset>
        <legend>${rule.name || `Day Media rule ${index + 1}`}</legend>
        <label class="selector-control"><span>Name</span>
          <input .value=${rule.name ?? ""} @change=${(e: Event) => replace({ ...rule, name: (e.target as HTMLInputElement).value })}>
        </label>
        <label><input type="checkbox" .checked=${rule.enabled !== false}
          @change=${(e: Event) => replace({ ...rule, enabled: (e.target as HTMLInputElement).checked })}> Enabled</label>
        <label class="selector-control"><span>Priority</span>
          <input type="number" step="any" .value=${String(rule.priority ?? 0)} @change=${(e: Event) => {
            const priority = (e.target as HTMLInputElement).valueAsNumber;
            if (Number.isFinite(priority)) replace({ ...rule, priority });
          }}>
        </label>
        <label class="selector-control"><span>Match (JSON)</span>
          <textarea rows="3" .value=${JSON.stringify(rule.match ?? {}, null, 2)}
            @input=${(e: Event) => (e.target as HTMLTextAreaElement).setCustomValidity("")}
            @change=${(e: Event) => {
              const input = e.target as HTMLTextAreaElement;
              try {
                const match: unknown = JSON.parse(input.value);
                if (!match || typeof match !== "object" || Array.isArray(match)) throw new Error();
                replace({ ...rule, match: match as Record<string, unknown> });
              } catch {
                input.setCustomValidity("Enter a JSON object for the shared matcher.");
                input.reportValidity();
              }
            }}></textarea>
        </label>
        <label class="selector-control"><span>Display style</span>
          <select @change=${(e: Event) => {
            const mode = (e.target as HTMLSelectElement).value;
            const shared = { source: media.source, span_mode: media.span_mode, opacity: media.opacity ?? opacity };
            const next: DayMediaRule["media"] = mode === "badge" ? { ...shared, type: "badge" }
              : { ...(media.type === "background" ? media : shared), type: "background",
                render_mode: mode === "fill" ? "fill" : "watermark", opacity: shared.opacity,
                object_fit: mode === "fill" ? "cover" : "contain",
                ...(mode === "fill" && imageEditor ? { focal_x: 50, focal_y: 50 } : {}) };
            replace({ ...rule, media: next });
          }}>
            <option value="badge" ?selected=${display === "badge"}>Badge</option>
            <option value="watermark" ?selected=${display === "watermark"}>Watermark</option>
            <option value="fill" ?selected=${display === "fill"}>Full background</option>
          </select>
        </label>
        ${imageEditor ? imageEditor(media, (source) => field("source", source)) : textField("Image source (/local/ or HTTPS)", "source", media.source)}
        ${imageEditor && display === "fill"
          ? html`<label><span>Object fit</span><select @change=${(e: Event) => {
            const fit = (e.target as HTMLSelectElement).value as "cover" | "contain";
            replace({ ...rule, media: { ...media, type: "background", object_fit: fit, size: fit } });
          }}>${OBJECT_FITS.map(fit => html`<option ?selected=${(media.object_fit ?? "cover") === fit}>${fit}</option>`)}</select></label>`
          : select("Object fit", "object_fit", media.object_fit ?? (watermark ? "contain" : "cover"), OBJECT_FITS)}
        ${select("Span mode", "span_mode", media.span_mode ?? "all_days", SPAN_MODES)}
        ${dayImageOpacityControl(opacity, (value) => field("opacity", value))}
        ${media.type === "badge" ? html`
          ${select("Shape", "shape", media.shape ?? "circle", BADGE_SHAPES)}
          ${select("Position", "position", media.position ?? "top_right", BADGE_POSITIONS)}
          ${numeric("Size (px)", "size", media.size ?? 30, 16, 64)}
          ${numeric("Border width (px)", "border_width", media.border_width ?? 0, 0, 4)}
          ${textField("Border color", "border_color", media.border_color)}
          ${numeric("Horizontal offset (px)", "offset_x", media.offset_x ?? 0, -20, 20)}
          ${numeric("Vertical offset (px)", "offset_y", media.offset_y ?? 0, -20, 20)}
        ` : html`
          ${watermark ? html`
            ${numeric("Scale (%)", "scale", media.scale ?? 50, 20, 90)}
            ${select("Position", "position", media.position ?? "bottom_right", WATERMARK_POSITIONS)}
          ` : imageEditor ? html`
            ${numeric("Horizontal focal point (%)", "focal_x", media.focal_x ?? (media.position === "left" ? 0 : media.position === "right" ? 100 : 50), 0, 100)}
            ${numeric("Vertical focal point (%)", "focal_y", media.focal_y ?? (media.position === "top" ? 0 : media.position === "bottom" ? 100 : 50), 0, 100)}
          ` : html`
            ${select("Position", "position", media.position ?? "center", BACKGROUND_POSITIONS)}
            ${select("Background size", "size", media.size ?? media.object_fit ?? "cover", BACKGROUND_SIZES)}
            ${select("Repeat", "repeat", media.repeat ?? "no-repeat", BACKGROUND_REPEATS)}
          `}
          ${select("Blend mode", "blend_mode", media.blend_mode ?? "normal", BLEND_MODES)}
        `}
        <button type="button" @click=${() => update(rules.filter((_, i) => i !== index))}>Remove rule</button>
      </fieldset>`;
    })}
    <button type="button" @click=${() => update([...rules, { match: {}, media: { type: "badge", source: "", opacity: NEW_DAY_IMAGE_OPACITY } }])}>
      Add Day Media rule
    </button>
  </section>`;
}
