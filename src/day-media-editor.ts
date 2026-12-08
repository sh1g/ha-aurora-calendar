import { html } from "lit";
import {
  BACKGROUND_MODES, BACKGROUND_POSITIONS, BACKGROUND_REPEATS, BACKGROUND_SIZES, BADGE_POSITIONS, BADGE_SHAPES,
  BLEND_MODES, DEFAULT_WATERMARK_OPACITY, OBJECT_FITS, SPAN_MODES, WATERMARK_POSITIONS, type DayMediaRule,
} from "./day-media.js";

export function renderDayMediaEditor(rules: DayMediaRule[], update: (rules: DayMediaRule[]) => void) {
  return html`<section class="editor-section">
    <h3>Day Media</h3>
    ${rules.map((rule, index) => {
      if (!rule || typeof rule !== "object" || !rule.media) return html`
        <button type="button" @click=${() => update(rules.filter((_, i) => i !== index))}>Remove invalid rule</button>`;
      const media = rule.media;
      const watermark = media.type === "background" && media.render_mode !== "fill";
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
        <label class="selector-control"><span>Media type</span>
          <select @change=${(e: Event) => {
            const type = (e.target as HTMLSelectElement).value === "background" ? "background" : "badge";
            replace({ ...rule, media: { type, source: media.source, object_fit: media.object_fit, span_mode: media.span_mode } });
          }}>
            <option value="badge" ?selected=${media.type === "badge"}>Badge</option>
            <option value="background" ?selected=${media.type === "background"}>Background</option>
          </select>
        </label>
        ${textField("Image source (/local/ or HTTPS)", "source", media.source)}
        ${select("Object fit", "object_fit", media.object_fit ?? (watermark ? "contain" : "cover"), OBJECT_FITS)}
        ${select("Span mode", "span_mode", media.span_mode ?? "all_days", SPAN_MODES)}
        ${media.type === "badge" ? html`
          ${select("Shape", "shape", media.shape ?? "circle", BADGE_SHAPES)}
          ${select("Position", "position", media.position ?? "top_right", BADGE_POSITIONS)}
          ${numeric("Size (px)", "size", media.size ?? 30, 16, 64)}
          ${numeric("Opacity", "opacity", media.opacity ?? 1, 0, 1, 0.01)}
          ${numeric("Border width (px)", "border_width", media.border_width ?? 0, 0, 4)}
          ${textField("Border color", "border_color", media.border_color)}
          ${numeric("Horizontal offset (px)", "offset_x", media.offset_x ?? 0, -20, 20)}
          ${numeric("Vertical offset (px)", "offset_y", media.offset_y ?? 0, -20, 20)}
        ` : html`
          ${select("Render mode", "render_mode", watermark ? "watermark" : "fill", BACKGROUND_MODES)}
          <p>Display the image as a subtle decorative mark inside the day cell instead of filling the entire background.</p>
          ${watermark ? html`
            ${numeric("Scale (%)", "scale", media.scale ?? 50, 20, 90)}
            ${select("Position", "position", media.position ?? "bottom_right", WATERMARK_POSITIONS)}
            ${numeric("Opacity", "opacity", Math.min(0.25, media.opacity ?? DEFAULT_WATERMARK_OPACITY), 0, 0.25, 0.01)}
          ` : html`
            ${select("Position", "position", media.position ?? "center", BACKGROUND_POSITIONS)}
            ${select("Background size", "size", media.size ?? media.object_fit ?? "cover", BACKGROUND_SIZES)}
            ${numeric("Opacity", "opacity", media.opacity ?? 0.08, 0, 0.5, 0.01)}
            ${select("Repeat", "repeat", media.repeat ?? "no-repeat", BACKGROUND_REPEATS)}
          `}
          ${select("Blend mode", "blend_mode", media.blend_mode ?? "normal", BLEND_MODES)}
        `}
        <button type="button" @click=${() => update(rules.filter((_, i) => i !== index))}>Remove rule</button>
      </fieldset>`;
    })}
    <button type="button" @click=${() => update([...rules, { match: {}, media: { type: "badge", source: "" } }])}>
      Add Day Media rule
    </button>
  </section>`;
}
