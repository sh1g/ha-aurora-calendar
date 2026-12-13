import { LitElement, css, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { until } from "lit/directives/until.js";
import { styleMap } from "lit/directives/style-map.js";
import { repeat } from "lit/directives/repeat.js";
import { dayImageOpacityControl, renderDayMediaEditor } from "./day-media-editor.js";
import { normalizeViewMode, VIEW_MODES } from "./utils.js";
import { dayImageOpacity, DEFAULT_WATERMARK_OPACITY, NEW_DAY_IMAGE_OPACITY, safeMediaSource, WATERMARK_POSITIONS } from "./day-media.js";
import { resolveFamilyMedia, stableLocalPhoto } from "./family-media.js";
import { FAMILY_EVENT_DEFAULTS, displayedMonth, FamilyDisplayClock, FamilySubscription, familyRequest, stepDisplay, type DateEntry,
  type DisplayPeriod, type FamilyProfile, type FamilySnapshot, type Photo } from "./family-profile.js";
import { CONFIG_DEFAULTS, type HomeAssistant } from "./types.js";
import { WALL_CONTROLS } from "./wall-display.js";
import type { AuroraDayStyleRule, AuroraEventStyleRule } from "./style-rules.js";

const tabs = ["Display", "Hero", "Badges", "Recurring Dates", "Calendar", "Tasks"] as const;
const months = Array.from({ length: 12 }, (_, i) =>
  new Intl.DateTimeFormat(undefined, { month: "long", timeZone: "UTC" }).format(Date.UTC(2026, i, 1)));
const repeatOptions = ["none", "weekly", "monthly", "yearly"];
const id = () => globalThis.crypto?.randomUUID?.() ?? Array.from(crypto.getRandomValues(new Uint8Array(16)), (byte) => byte.toString(16).padStart(2, "0")).join("");
const input = (event: Event) => event.target as HTMLInputElement;
const selected = (event: Event) => (event as CustomEvent<{ value?: unknown }>).detail?.value;
const pickerValue = (photo?: Photo) => photo ? { media_content_id: photo.source, media_content_type: "image/jpeg" } : undefined;

@customElement("aurora-family-manager-card")
export class AuroraFamilyManagerCard extends LitElement {
  @property({ attribute: false }) hass?: HomeAssistant;
  @state() private tab: typeof tabs[number] = "Display";
  @state() private wallPeriod?: DisplayPeriod;
  @state() private displayBusy = false;
  @state() private displayStatus = "";
  @state() private month = String(new Date().getMonth() + 1);
  @state() private preview = 0;
  @state() private draft: FamilyProfile = {};
  @state() private status = "Loading profile…";
  @state() private busy = false;
  @state() private dirty = false;
  private profile = "family";
  private defaults: FamilyProfile = {};
  private wallPath?: string;
  private revision?: number;
  private incoming?: FamilySnapshot;
  private checkUnsaved = (event: BeforeUnloadEvent) => {
    if (this.dirty) {
      event.preventDefault();
      event.returnValue = "";
    }
  };

  constructor() {
    super();
    new FamilyDisplayClock(this, () => this.wallPeriod?.follow_current_month === true);
    new FamilySubscription(this, () => this.profile, (snapshot) => {
      const previous = this.incoming;
      if (previous && previous.revision > snapshot.revision) return;
      this.incoming = snapshot;
      this.wallPeriod = snapshot.profile.display;
      if (this.dirty && previous) {
        const { display: _previous, ...previousContent } = previous.profile;
        const { display, ...content } = snapshot.profile;
        if (JSON.stringify(previousContent) === JSON.stringify(content)) {
          this.revision = snapshot.revision;
          this.draft = { ...this.draft, display };
        }
      }
      if (this.dirty || this.busy || this.revision === snapshot.revision) return;
      this.accept(snapshot);
    }, () => { this.status = "Family profile unavailable."; });
  }

  setConfig(config: { family_profile?: string; defaults?: FamilyProfile; wall_path?: string }) {
    this.profile = config.family_profile ?? "family";
    this.defaults = config.defaults ?? {};
    this.wallPath = config.wall_path && /^\/(?!\/)[^\\]*$/.test(config.wall_path) ? config.wall_path : undefined;
  }

  connectedCallback() {
    super.connectedCallback();
    window.addEventListener("beforeunload", this.checkUnsaved);
  }

  disconnectedCallback() {
    window.removeEventListener("beforeunload", this.checkUnsaved);
    super.disconnectedCallback();
  }

  private accept(snapshot: FamilySnapshot) {
    this.revision = snapshot.revision;
    this.wallPeriod = snapshot.profile.display;
    this.draft = structuredClone({
      ...this.defaults, ...snapshot.profile,
      calendar: { ...this.defaults.calendar, ...snapshot.profile.calendar },
      tasks: { ...this.defaults.tasks, ...snapshot.profile.tasks },
    });
    this.dirty = false;
    this.status = "";
  }

  private get displayPeriod() {
    return displayedMonth(this.wallPeriod, new Date(), this.hass?.config?.time_zone);
  }

  private async setDisplay(period: DisplayPeriod) {
    if (!this.hass || this.revision === undefined || this.displayBusy) return;
    this.displayBusy = true;
    this.displayStatus = "";
    try {
      const snapshot = await this.hass.callWS<FamilySnapshot>({ ...familyRequest("set_display", this.profile), ...period });
      if (!this.incoming || snapshot.revision >= this.incoming.revision) this.wallPeriod = snapshot.profile.display;
    } catch {
      this.displayStatus = "Could not change the wall display. Try again.";
    } finally {
      this.displayBusy = false;
    }
  }

  private display() {
    const period = this.displayPeriod;
    const set = (change: Partial<DisplayPeriod>) => void this.setDisplay({ ...period, ...change, follow_current_month: false });
    const prev = stepDisplay(period, -1);
    const next = stepDisplay(period, 1);
    return html`
      <section class="display-state">
        <div>Current wall display</div>
        <h2>${months[period.month - 1]} ${period.year}</h2>
        <div>${period.follow_current_month ? "Following current month" : "Manual month"}</div>
      </section>
      <fieldset ?disabled=${this.displayBusy}>
        <div class="actions">
          <button ?disabled=${prev.year < 1900} @click=${() => void this.setDisplay(prev)}>Previous</button>
          <button @click=${() => void this.setDisplay({ ...period, follow_current_month: true })}>Today</button>
          <button ?disabled=${next.year > 9999} @click=${() => void this.setDisplay(next)}>Next</button>
        </div>
        ${this.select("Month", months[period.month - 1], months, (month) => set({ month: months.indexOf(month) + 1 }))}
        ${this.number("Year", period.year, 1900, 9999, (year) => set({ year: Math.trunc(year) }))}
      </fieldset>
      ${this.wallPath ? html`<a class="wall-link" href=${this.hass?.hassUrl?.(this.wallPath) ?? this.wallPath}>Open Wall Display</a>` : nothing}
      <span role="status">${this.displayStatus}</span>`;
  }

  private change(edit: (draft: FamilyProfile) => void) {
    const next = structuredClone(this.draft);
    edit(next);
    this.draft = next;
    this.dirty = true;
    this.status = "Unsaved changes";
  }

  private async save() {
    if (!this.hass || this.revision === undefined || this.busy) return;
    this.busy = true;
    try {
      const saved = await this.hass.callWS<FamilySnapshot>({
        ...familyRequest("save", this.profile), revision: this.revision, data: this.draft,
      });
      this.incoming = saved;
      this.accept(saved);
      this.status = "Saved";
    } catch {
      this.status = "Save failed. Your edits are still here. Check access, or reload the saved profile before trying again.";
    } finally {
      this.busy = false;
    }
  }

  private photo(value: unknown, prior?: Photo): Photo | undefined {
    const source = (value as { media_content_id?: unknown } | null)?.media_content_id;
    if (!source) return undefined;
    if (!stableLocalPhoto(source)) {
      this.status = "Choose a photo stored locally in Home Assistant.";
      return prior;
    }
    return { id: prior?.id ?? id(), source, position_x: prior?.position_x ?? 50, position_y: prior?.position_y ?? 50 };
  }

  private picker(label: string, photo: Photo | undefined, update: (photo?: Photo) => void) {
    return this.selector(label, { media: { accept: ["image/*"], image_upload: true } }, pickerValue(photo),
      (value) => update(this.photo(value, photo)));
  }

  private selector(label: string, selector: object, value: unknown, update: (value: unknown) => void) {
    return html`<ha-selector .hass=${this.hass} .label=${label} .selector=${selector}
      .value=${value} @value-changed=${(event: Event) => update(selected(event))}></ha-selector>`;
  }

  private picture(photo: Photo | undefined, appearance?: { opacity: number; fit?: string }) {
    if (!photo) return nothing;
    const show = (url?: string) => url ? html`<img src=${url} alt="" style=${styleMap({
      objectPosition: `${photo.position_x ?? 50}% ${photo.position_y ?? 50}%`,
      objectFit: appearance?.fit,
      opacity: appearance?.opacity,
    })} @error=${(event: Event) => { (event.target as HTMLImageElement).hidden = true; }}>` : nothing;
    const url = resolveFamilyMedia(this.hass, photo.source);
    return typeof url === "string" ? show(url) : url ? until(url.then(show), nothing) : nothing;
  }

  private dayPhoto(label: string, empty: string, photo: Photo | undefined, appearance: { opacity: number; fit?: string },
    update: (photo?: Photo) => void, remove: string) {
    const valid = photo && safeMediaSource(photo.source) ? photo : undefined;
    const choose = this.picker("Choose / Upload", undefined, (picked) => {
      if (picked) update({ ...valid, ...picked, id: valid?.id ?? picked.id,
        position_x: valid?.position_x ?? picked.position_x, position_y: valid?.position_y ?? picked.position_y });
    });
    return html`<section class="day-photo">
      <strong>${label}</strong>
      ${valid ? html`
        ${this.picture(valid, appearance)}
        <details><summary>Replace</summary>${choose}</details>
        <button type="button" @click=${() => update(undefined)}>${remove}</button>
      ` : html`<p>${empty}</p>${choose}`}
    </section>`;
  }

  private text(label: string, value: string, update: (value: string) => void, type = "text") {
    return html`<label>${label}<input type=${type} .value=${value}
      @change=${(event: Event) => update(input(event).value)}></label>`;
  }

  private number(label: string, value: number, min: number, max: number, update: (value: number) => void, step = 1) {
    return html`<label>${label}<input type="number" min=${min} max=${max} step=${step} .value=${String(value)}
      @change=${(event: Event) => {
        const value = input(event).valueAsNumber;
        if (Number.isFinite(value)) update(Math.max(min, Math.min(max, value)));
      }}></label>`;
  }

  private toggle(label: string, value: boolean, update: (value: boolean) => void) {
    return html`<label class="toggle"><input type="checkbox" .checked=${value}
      @change=${(event: Event) => update(input(event).checked)}>${label}</label>`;
  }

  private select(label: string, value: string, choices: string[], update: (value: string) => void) {
    return html`<label>${label}<select @change=${(event: Event) => update(input(event).value)}>
      ${choices.map((choice) => html`<option ?selected=${value === choice}>${choice}</option>`)}
    </select></label>`;
  }

  private entity(label: string, domain: "todo" | "calendar", value: string, update: (value: string) => void) {
    return this.selector(label, { entity: { filter: { domain } } }, value || undefined,
      (value) => update(String(value ?? "")));
  }

  private json(label: string, value: unknown, update: (value: unknown) => void) {
    return html`<label>${label}<textarea rows="5" .value=${JSON.stringify(value, null, 2)}
      @change=${(event: Event) => {
        const field = event.target as HTMLTextAreaElement;
        try { update(JSON.parse(field.value)); field.setCustomValidity(""); }
        catch { field.setCustomValidity("Enter valid JSON of the expected type."); field.reportValidity(); }
      }}></textarea></label>`;
  }

  private focal(photo: Photo, update: (patch: Partial<Photo>) => void) {
    return (["position_x", "position_y"] as const).map((axis, index) => html`<label>Focal ${index ? "Y" : "X"}
      <input type="range" min="0" max="100" .value=${String(photo[axis] ?? 50)}
        @input=${(event: Event) => update({ [axis]: Number(input(event).value) })}></label>`);
  }

  private hero() {
    const hero = this.draft.hero ?? {};
    const photos = hero.months?.[this.month] ?? [];
    const current = photos[Math.min(this.preview, Math.max(0, photos.length - 1))];
    const set = (patch: FamilyProfile["hero"]) => this.change((draft) => { draft.hero = { ...draft.hero, ...patch }; });
    const album = (next: Photo[]) => set({ months: { ...hero.months, [this.month]: next } });
    const patch = (photoId: string, value: Partial<Photo>) => album(photos.map((photo) => photo.id === photoId ? { ...photo, ...value } : photo));
    const move = (index: number, step: number) => {
      const next = [...photos];
      const to = index + step;
      if (to < 0 || to >= next.length) return;
      [next[index], next[to]] = [next[to], next[index]];
      album(next);
    };
    const rules = hero.overrides ?? [];
    return html`
      <label>Month<select @change=${(event: Event) => { this.month = input(event).value; this.preview = 0; }}>
        ${months.map((month, index) => html`<option value=${index + 1} ?selected=${this.month === String(index + 1)}>${month}</option>`)}
      </select></label>
      <button ?disabled=${this.displayBusy} @click=${() => void this.setDisplay({
        ...this.displayPeriod, month: Number(this.month), follow_current_month: false,
      })}>Show ${months[Number(this.month) - 1]} on wall</button>
      ${this.displayStatus ? html`<span role="status">${this.displayStatus}</span>` : nothing}
      ${this.picture(current)}
      ${current ? html`<div class="actions"><button @click=${() => { this.preview = (this.preview + photos.length - 1) % photos.length; }}>Previous</button>
        <span>${Math.min(this.preview + 1, photos.length)} of ${photos.length}</span>
        <button @click=${() => { this.preview = (this.preview + 1) % photos.length; }}>Next</button></div>` : nothing}
      ${this.selector("Choose or upload month photos", { media: { accept: ["image/*"], image_upload: true, multiple: true } },
        photos.map(pickerValue), (values) => {
          const consumed = new Set<string>();
          const next = (Array.isArray(values) ? values : values ? [values] : []).flatMap((value) => {
            const newPhoto = this.photo(value);
            if (!newPhoto) return [];
            const prior = photos.find((photo) => photo.source === newPhoto.source && !consumed.has(photo.id));
            if (prior) consumed.add(prior.id);
            return [prior ?? newPhoto];
          });
          album(next);
        })}
      ${repeat(photos, (photo) => photo.id, (photo, index) => html`<details><summary>Photo ${index + 1}</summary>
        ${this.picture(photo)}
        ${this.focal(photo, (value) => patch(photo.id, value))}
        ${this.picker("Replace photo", photo, (next) => next ? patch(photo.id, next) : album(photos.filter((item) => item.id !== photo.id)))}
        <div class="actions"><button @click=${() => move(index, -1)}>Move up</button>
          <button @click=${() => move(index, 1)}>Move down</button>
          <button @click=${() => album(photos.filter((item) => item.id !== photo.id))}>Remove</button></div>
      </details>`)}
      ${this.toggle("Play monthly slideshow", hero.slideshow_enabled !== false, (value) => set({ slideshow_enabled: value }))}
      ${this.number("Slideshow interval (seconds)", hero.slideshow_interval_seconds ?? 60, 15, 3600, (value) => set({ slideshow_interval_seconds: value }))}
      ${this.picker("Fallback photo", hero.fallback, (value) => set({ fallback: value }))}
      <details><summary>Special Hero Overrides</summary>
        ${repeat(rules, (rule) => rule.id, (rule) => {
          const update = (value: Partial<typeof rule>) => set({ overrides: rules.map((item) => item.id === rule.id ? { ...item, ...value } : item) });
          return html`<article>
            ${this.text("Name", rule.name, (name) => update({ name }))}
            ${this.text("Event title contains", typeof rule.match.title === "string" ? rule.match.title : "", (title) => update({ match: { title } }))}
            ${this.number("Priority", rule.priority ?? 0, -1000, 1000, (priority) => update({ priority }))}
            ${this.toggle("Enabled", rule.enabled !== false, (enabled) => update({ enabled }))}
            ${this.picker("Override photo", rule.photo, (photo) => update({ photo }))}
            ${rule.photo ? this.focal(rule.photo, (value) => update({ photo: { ...rule.photo!, ...value } })) : nothing}
            <button @click=${() => set({ overrides: rules.filter((item) => item.id !== rule.id) })}>Remove override</button>
          </article>`;
        })}
        <button @click=${() => set({ overrides: [...rules, { id: id(), name: "New override", match: { title: "Birthday" } }] })}>Add override</button>
      </details>`;
  }

  private dates(key: "badges" | "recurring_dates") {
    const badges = key === "badges";
    const items = this.draft[key] ?? [];
    const set = (next: DateEntry[]) => this.change((draft) => { draft[key] = next; });
    return html`
      ${repeat(items, (item) => item.id, (item) => {
        const patch = (value: Partial<DateEntry>) => set(items.map((entry) => entry.id === item.id ? { ...entry, ...value } : entry));
        const mode = item.photo_mode ?? "badge";
        const opacity = dayImageOpacity(item.photo_opacity, mode === "watermark" ? DEFAULT_WATERMARK_OPACITY : mode === "fill" ? 0.08 : 1);
        return html`<article>
          ${this.text(badges ? "Name" : "Title", (badges ? item.name : item.title) ?? "", (value) => patch(badges ? { name: value } : { title: value }))}
          ${this.text("Start date", item.start_date, (start_date) => patch({ start_date }), "date")}
          ${this.select("Repeat", item.recurrence, repeatOptions, (recurrence) => patch({ recurrence: recurrence as DateEntry["recurrence"] }))}
          ${this.toggle("Enabled", item.enabled !== false, (enabled) => patch({ enabled }))}
          ${badges ? html`
            ${this.select("Shape", item.shape ?? "circle", ["circle", "rounded", "square"], (shape) => patch({ shape: shape as DateEntry["shape"] }))}
            ${this.number("Size (px)", item.size ?? 30, 16, 64, (size) => patch({ size }))}
            ${this.select("Position", item.position ?? "top_right", ["top_right", "top_left", "bottom_right", "bottom_left"], (position) => patch({ position: position as DateEntry["position"] }))}
            ${this.number("Priority", item.priority ?? 0, -1000, 1000, (priority) => patch({ priority }))}
          ` : html`
            ${this.select("Display as", item.display_mode ?? "event", ["event", "day_accent"], (display_mode) => patch({ display_mode: display_mode as DateEntry["display_mode"] }))}
            ${this.text("Color", item.color ?? "#a9634b", (color) => patch({ color }), "color")}
            ${this.text("Icon (MDI)", item.icon ?? "", (icon) => patch({ icon }))}
            <label>Photo display<select @change=${(event: Event) => patch({
              photo_mode: input(event).value as DateEntry["photo_mode"], photo_opacity: item.photo_opacity ?? opacity,
            })}>
              <option value="badge" ?selected=${mode === "badge"}>Badge</option>
              <option value="watermark" ?selected=${mode === "watermark"}>Watermark</option>
              <option value="fill" ?selected=${mode === "fill"}>Full background</option>
            </select></label>
            ${mode === "watermark" ? html`
              ${this.number("Scale (%)", item.photo_scale ?? 50, 20, 90, (photo_scale) => patch({ photo_scale }))}
              ${this.select("Position", item.photo_position ?? "bottom_right", [...WATERMARK_POSITIONS],
                (photo_position) => patch({ photo_position: photo_position as DateEntry["photo_position"] }))}
            ` : mode === "fill" ? html`
              ${this.select("Object fit", item.photo_fit ?? "cover", ["cover", "contain"],
                (photo_fit) => patch({ photo_fit: photo_fit as DateEntry["photo_fit"] }))}
              ${item.photo ? this.focal(item.photo, (value) => patch({ photo: { ...item.photo!, ...value } })) : nothing}
            ` : nothing}
          `}
          ${dayImageOpacityControl(opacity, (photo_opacity) => patch({ photo_opacity }))}
          ${this.dayPhoto(badges ? "Badge photo" : "Photo", badges ? "No badge photo" : "No photo", item.photo,
            { opacity, fit: item.photo_fit }, (photo) => patch({ photo }), "Remove photo")}
          <button class="delete-rule" @click=${() => set(items.filter((entry) => entry.id !== item.id))}>
            ${badges ? "Delete badge rule" : "Delete recurring date"}
          </button>
        </article>`;
      })}
      <button @click=${() => {
        const now = new Date();
        const start_date = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
        set([...items, { id: id(), start_date, recurrence: "none", enabled: true, photo_opacity: NEW_DAY_IMAGE_OPACITY }]);
      }}>Add ${badges ? "badge" : "recurring date"}</button>`;
  }

  private appearanceRules<T extends AuroraEventStyleRule | AuroraDayStyleRule>(rules: T[], update: (rules: T[]) => void) {
    return html`
      ${rules.map((rule, index) => {
        const patch = (value: Partial<T>) => update(rules.map((item, i) => i === index ? { ...item, ...value } : item));
        return html`<article>
          ${this.text("Name", rule.name ?? rule.id ?? "", (name) => patch({ name } as Partial<T>))}
          ${this.toggle("Enabled", rule.enabled !== false, (enabled) => patch({ enabled } as Partial<T>))}
          ${this.number("Priority", rule.priority ?? 0, -1000, 1000, (priority) => patch({ priority } as Partial<T>))}
          ${this.text("Background", rule.style?.background_color ?? "", (background_color) =>
            patch({ style: { ...rule.style, background_color } } as Partial<T>))}
          ${this.text("Border color", rule.style?.border_color ?? "", (border_color) =>
            patch({ style: { ...rule.style, border_color } } as Partial<T>))}
          ${this.json("Matching conditions", rule.match, (match) => {
            if (!match || typeof match !== "object" || Array.isArray(match)) throw new Error();
            patch({ match } as Partial<T>);
          })}
          <button @click=${() => update(rules.filter((_, i) => i !== index))}>Remove rule</button>
        </article>`;
      })}
      <button @click=${() => update([...rules, { id: id(), name: "New rule", enabled: false, match: {}, style: {} } as T])}>Add rule</button>
      <details><summary>Advanced appearance and matching</summary>
        ${this.json("Rules", rules, (value) => {
          if (!Array.isArray(value) || value.some((rule) => !rule || typeof rule !== "object" || !rule.match || !rule.style)) throw new Error();
          update(value);
        })}
      </details>`;
  }

  private calendar() {
    const settings = { ...FAMILY_EVENT_DEFAULTS, ...this.draft.calendar };
    const set = (patch: FamilyProfile["calendar"]) => this.change((draft) => { draft.calendar = { ...draft.calendar, ...patch }; });
    const sources = settings.sources ?? [];
    const wall = settings.wall_display ?? {};
    const fields = [
      ["Maximum event font (px)", "event_font_size", 11, 24, 1],
      ["Minimum event font (px)", "event_font_min_size", 10, 24, 1],
      ["Emergency width (px)", "event_font_unbounded_below_width", 0, 4000, 1],
      ["Event font weight", "event_font_weight", 400, 900, 100],
      ["Event line height", "event_line_height", 1, 1.5, 0.05],
    ] as const;
    return html`
      <details><summary>Calendar sources</summary>
        ${sources.map((source, index) => {
          const update = (value: Partial<typeof source>) => set({ sources: sources.map((item, i) => i === index ? { ...item, ...value } : item) });
          return html`<article>
            ${this.entity("Calendar", "calendar", source.entity, (entity) => update({ entity }))}
            ${this.text("Display label", source.label ?? "", (label) => update({ label }))}
            ${this.text("Accent color", source.color ?? "#3b82f6", (color) => update({ color }), "color")}
            ${this.toggle("Enabled", source.enabled !== false, (enabled) => update({ enabled }))}
            <button @click=${() => set({ sources: sources.filter((_, i) => i !== index) })}>Remove calendar</button>
          </article>`;
        })}
        <button @click=${() => set({ sources: [...sources, { entity: "", enabled: true }] })}>Add calendar</button>
      </details>
      ${this.select("Week starts on", settings.week_start ?? "sunday", ["sunday", "monday"], (week_start) => set({ week_start: week_start as "sunday" | "monday" }))}
      ${this.select("Default View", normalizeViewMode(settings.default_view), VIEW_MODES,
        (view) => set({ default_view: normalizeViewMode(view) }))}
      ${this.toggle("Wrap event titles", settings.wrap_event_titles ?? true, (wrap_event_titles) => set({ wrap_event_titles }))}
      ${this.toggle("Auto-fit event titles", settings.event_font_auto_fit ?? true, (event_font_auto_fit) => set({ event_font_auto_fit }))}
      ${fields.map(([label, key, min, max, step]) => this.number(label, settings[key] ?? CONFIG_DEFAULTS[key], min, max,
        (value) => set({ [key]: value }), step))}
      <details><summary>Wall display</summary>
        ${this.toggle("Wall display mode", wall.enabled ?? true, (enabled) => set({ wall_display: { ...wall, enabled } }))}
        ${WALL_CONTROLS.map((key) => this.toggle(key.replace(/_/g, " "), wall[key] ?? false,
          (value) => set({ wall_display: { ...wall, [key]: value } })))}
      </details>
      <details><summary>Event Styles</summary>
        ${this.appearanceRules(settings.event_styles ?? [], (event_styles) => set({ event_styles }))}</details>
      <details><summary>Day Styles</summary>
        ${this.appearanceRules(settings.day_styles ?? [], (day_styles) => set({ day_styles }))}</details>
      <details><summary>Advanced Day Media</summary>
        ${renderDayMediaEditor(settings.day_media ?? [], (day_media) => set({ day_media }), (media, change) => {
          const source = safeMediaSource(media.source);
          const fill = media.type === "background" && media.render_mode === "fill";
          const opacity = dayImageOpacity(media.opacity, media.type === "badge" ? 1
            : dayImageOpacity(settings.day_media_background_opacity, fill ? 0.08 : DEFAULT_WATERMARK_OPACITY));
          const photo = source ? { id: source, source,
            position_x: media.type === "background" ? media.focal_x : undefined,
            position_y: media.type === "background" ? media.focal_y : undefined } : undefined;
          return this.dayPhoto("Image", "No image", photo, { opacity, fit: media.object_fit ?? (media.type === "background" && !fill ? "contain" : "cover") },
            (replacement) => change(replacement?.source), "Remove image");
        }, settings.day_media_background_opacity)}</details>`;
  }

  private tasks() {
    const tasks = this.draft.tasks ?? {};
    const columns = tasks.columns ?? [
      { name: "Groceries", entity: "todo.aurora_test_groceries", icon: "mdi:cart-outline" },
      { name: "To Dos", entity: "todo.aurora_test_todos", icon: "mdi:check-circle-outline" },
      { name: "Household", entity: "todo.aurora_test_household", icon: "mdi:home-outline" },
    ];
    const set = (patch: FamilyProfile["tasks"]) => this.change((draft) => { draft.tasks = { ...draft.tasks, ...patch }; });
    return html`
      ${columns.map((column, index) => {
        const patch = (value: Partial<typeof column>) => set({ columns: columns.map((item, i) => i === index ? { ...item, ...value } : item) });
        return html`<article>
          ${this.text("Label", column.name, (name) => patch({ name }))}
          ${this.entity("To-do list", "todo", column.entity, (entity) => patch({ entity }))}
          ${this.text("Icon (MDI)", column.icon ?? "", (icon) => patch({ icon }))}
          ${this.toggle("Fit rows automatically", typeof column.max_items !== "number", (fit) => patch({ max_items: fit ? "auto" : 5 }))}
          ${typeof column.max_items === "number" ? this.number("Maximum rows", column.max_items, 1, 100, (max_items) => patch({ max_items })) : nothing}
        </article>`;
      })}
      ${this.toggle("Show counts", tasks.show_counts !== false, (show_counts) => set({ show_counts }))}
      ${this.toggle("Show due dates", tasks.show_due !== false, (show_due) => set({ show_due }))}`;
  }

  private exportSettings() {
    if (!this.incoming) return;
    const url = URL.createObjectURL(new Blob([JSON.stringify({ version: 1, profile: this.incoming.profile }, null, 2)], { type: "application/json" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "aurora-family-settings.json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  render() {
    return html`<ha-card>
      <h1>Aurora Family Manager</h1>
      <nav aria-label="Family settings">${tabs.map((tab) => html`<button aria-pressed=${this.tab === tab}
        @click=${() => { this.tab = tab; }}>${tab}</button>`)}</nav>
      <fieldset ?disabled=${this.busy || this.revision === undefined}>
        ${this.tab === "Display" ? this.display() : this.tab === "Hero" ? this.hero() : this.tab === "Badges" ? this.dates("badges")
          : this.tab === "Recurring Dates" ? this.dates("recurring_dates") : this.tab === "Calendar" ? this.calendar() : this.tasks()}
      </fieldset>
      <footer ?hidden=${this.tab === "Display"}>
        <span role="status">${this.status}</span>
        <div class="actions"><button class="save" ?disabled=${!this.dirty || this.busy || this.revision === undefined}
          @click=${() => void this.save()}>Save</button>
          ${this.dirty ? html`<button @click=${() => {
            if (this.incoming && confirm("Discard unsaved changes?")) this.accept(this.incoming);
          }}>Reload saved</button>` : nothing}
          <button ?disabled=${!this.incoming} @click=${() => this.exportSettings()}>Export settings</button>
        </div>
      </footer>
    </ha-card>`;
  }

  static styles = css`
    :host { display: block; box-sizing: border-box; min-width: 0; max-width: 820px; margin: auto; }
    ha-card { padding: clamp(12px, 4vw, 24px); box-sizing: border-box; min-width: 0; }
    h1 { font-size: 24px; margin: 0 0 16px; }
    .display-state h2 { margin: 6px 0; font-size: clamp(26px, 7vw, 40px); }
    .wall-link { min-height: 44px; display: inline-flex; align-items: center; }
    nav, .actions { display: flex; flex-wrap: wrap; align-items: center; gap: 7px; }
    nav { margin-bottom: 18px; }
    button, input, select, textarea { font: inherit; min-width: 0; }
    button { min-height: 44px; padding: 6px 12px; border-radius: 8px; border: 1px solid var(--divider-color, #bbb); color: var(--primary-text-color); background: var(--card-background-color); cursor: pointer; }
    button[aria-pressed="true"], .save { color: var(--text-primary-color, white); background: var(--primary-color, #216789); }
    button:disabled { opacity: .5; }
    fieldset { min-width: 0; padding: 0; border: 0; margin: 0; display: grid; gap: 12px; }
    label { min-width: 0; display: grid; gap: 4px; }
    input:not([type="checkbox"]), select, textarea, ha-selector { box-sizing: border-box; width: 100%; display: block; min-height: 44px; max-width: 100%; }
    input[type="range"] { margin: 0; }
    .day-photo { display: grid; gap: 8px; }
    .day-photo p { margin: 0; }
    .day-photo button { justify-self: start; }
    .delete-rule { color: var(--error-color, #a32626); border-color: currentColor; margin-top: 16px; }
    input:not([type="range"]):not([type="checkbox"]), select, textarea { border: 1px solid var(--divider-color, #bbb); border-radius: 6px; padding: 6px; background: var(--card-background-color); color: var(--primary-text-color); }
    .toggle { display: flex; align-items: center; gap: 8px; min-height: 44px; }
    .toggle input { width: 20px; height: 20px; }
    article, details { margin: 4px 0; padding: 10px; border: 1px solid var(--divider-color, #ccc); border-radius: 8px; min-width: 0; }
    article > *, details > * { margin: 6px 0; }
    summary { font-weight: 650; padding: 8px 0; cursor: pointer; }
    img { width: 100%; max-width: 100%; aspect-ratio: 16 / 9; object-fit: cover; border-radius: 8px; }
    footer { padding-top: 16px; }
    [role="status"] { display: block; margin-bottom: 6px; min-height: 1em; overflow-wrap: anywhere; }
  `;
}
