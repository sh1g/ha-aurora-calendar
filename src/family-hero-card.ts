import { LitElement, css, html, nothing, type PropertyValues } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { keyed } from "lit/directives/keyed.js";
import { styleMap } from "lit/directives/style-map.js";
import { fetchEventsForRange } from "./event-utils.js";
import { formatHeroPeriod, heroFallback, heroPeriod, normalizeHeroConfig, selectHero, type HeroSelection } from "./family-hero.js";
import type { CalendarEvent, HomeAssistant } from "./types.js";
import { displayedMonth, familyEvents, FamilySubscription, type FamilyProfile } from "./family-profile.js";
import { resolveFamilyMedia } from "./family-media.js";

@customElement("aurora-family-hero-card")
export class AuroraFamilyHeroCard extends LitElement {
  @property({ attribute: false }) hass?: HomeAssistant;
  @state() private config = normalizeHeroConfig({});
  @state() private shown?: HeroSelection;
  @state() private previous?: HeroSelection;
  @state() private periodLabel = "";
  private period?: ReturnType<typeof heroPeriod>;
  private zone?: string;
  private boundary?: ReturnType<typeof setTimeout>;
  private events: CalendarEvent[] = [];
  private request = 0;
  private rangeKey = "";
  private calendarStates: unknown[] = [];
  private imageRequest = 0;
  private selectionKey?: string;
  private profileName?: string;
  private family?: FamilyProfile;
  private managedOverrides = normalizeHeroConfig({});
  private shownMonth = "";
  private baseConfig: Record<string, unknown> = {};
  private slideTimer?: ReturnType<typeof setTimeout>;
  private slide = 0;
  private albumKey = "";

  constructor() {
    super();
    new FamilySubscription(this, () => this.profileName, ({ profile }) => {
      this.family = profile;
      this.applyConfig();
    });
  }

  static getStubConfig() { return { type: "custom:aurora-family-hero-card" }; }
  getCardSize() { return 5; }

  setConfig(config: unknown): void {
    this.baseConfig = config && typeof config === "object" ? config as Record<string, unknown> : {};
    const name = this.baseConfig.family_profile;
    if (name !== this.profileName) this.family = undefined;
    this.profileName = typeof name === "string" ? name : undefined;
    this.applyConfig();
  }

  private applyConfig(): void {
    this.config = normalizeHeroConfig(this.baseConfig);
    this.managedOverrides = normalizeHeroConfig({
      overrides: (this.family?.hero?.overrides ?? []).map((rule) => ({ ...rule, image: rule.photo?.source,
        image_position: `${rule.photo?.position_x ?? 50}% ${rule.photo?.position_y ?? 50}%` })),
    });
    this.period = undefined;
    this.rangeKey = "";
    this.events = [];
    this.request++;
    this.imageRequest++;
    this.selectionKey = undefined;
  }

  connectedCallback(): void {
    super.connectedCallback();
    this.refresh();
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    clearTimeout(this.boundary);
    clearTimeout(this.slideTimer);
    this.albumKey = "";
    this.period = undefined;
    this.rangeKey = "";
    this.request++;
    this.imageRequest++;
    this.selectionKey = undefined;
  }

  protected updated(changed: PropertyValues<this>): void {
    if (changed.has("hass") || (changed as Map<string, unknown>).has("config")) this.refresh();
  }

  private refresh(): void {
    if (!this.isConnected) return;
    const now = new Date();
    const zone = this.hass?.config?.time_zone;
    if (!this.period || this.zone !== zone || now >= this.period.nextDay || now < this.period.today) {
      this.zone = zone;
      this.period = heroPeriod(now, this.config.weekStart, zone);
      clearTimeout(this.boundary);
      this.boundary = setTimeout(() => this.refresh(), this.period.nextDay.getTime() - now.getTime() + 50);
    }
    const actual = displayedMonth(undefined, now, zone);
    const { year, month } = this.family ? displayedMonth(this.family.display, now, zone) : actual;
    const monthKey = `${year}-${month}`;
    if (this.family && this.shownMonth !== monthKey) {
      this.shownMonth = monthKey;
      this.shown = this.previous = undefined;
      this.selectionKey = undefined;
      this.imageRequest++;
    }
    const monthStart = new Date(year, month - 1, 1);
    const monthEnd = new Date(year, month, 1);
    const preview = year !== actual.year || month !== actual.month ? { start: monthStart, end: monthEnd } : undefined;
    const monthLabelDate = new Date(Date.UTC(year, month - 1, 1, 12));
    if (this.config.periodOverlay.enabled) {
      this.periodLabel = formatHeroPeriod(this.config.periodOverlay, this.family ? monthLabelDate : now,
        this.hass?.locale?.language, this.family ? "UTC" : zone);
    }
    const hass = this.hass;
    const managedSources = this.family?.calendar?.sources;
    const entities = managedSources ? managedSources.filter((item) => item.enabled !== false && item.entity).map((item) => item.entity) : this.config.entities;
    const { start, end } = preview ?? this.period;
    if (hass && entities.length && ((!preview && this.config.overrides.length) || this.managedOverrides.overrides.length)) {
      const states = entities.map((entity) => hass.states[entity]);
      const key = JSON.stringify([start.getTime(), end.getTime(), entities]);
      if (key !== this.rangeKey || states.some((state, index) => state !== this.calendarStates[index])) {
        if (key !== this.rangeKey) this.events = [];
        this.rangeKey = key;
        this.calendarStates = states;
        const request = ++this.request;
        const calendars = entities.map((entity_id) => ({ entity_id, person: entity_id, color: "", avatar: "" }));
        void fetchEventsForRange(hass, calendars, start, end, true).then((events) => {
          if (request !== this.request || !this.isConnected) return;
          this.events = events;
          this.refresh();
        });
      }
    }
    const familyHero = this.family?.hero;
    const album = familyHero?.months?.[String(month)] ?? [];
    const interval = Math.min(3600, Math.max(15, Number(familyHero?.slideshow_interval_seconds) || 60));
    const sliding = familyHero?.slideshow_enabled !== false && album.length > 1;
    const key = JSON.stringify([monthKey, album, interval, sliding]);
    if (key !== this.albumKey) {
      this.albumKey = key;
      this.slide = 0;
      clearTimeout(this.slideTimer);
      this.slideTimer = undefined;
    }
    if (sliding && this.slideTimer === undefined) {
      this.slideTimer = setTimeout(() => {
        this.slideTimer = undefined;
        this.slide = (this.slide + 1) % album.length;
        this.refresh();
      }, interval * 1000);
    }
    const photo = album[this.slide];
    const last = new Date(monthEnd);
    last.setDate(0);
    const recurring = familyEvents(this.family?.recurring_dates ?? [], monthStart, last);
    const managed = selectHero(this.managedOverrides, this.period, [...this.events, ...recurring], now, preview);
    const monthPhoto = photo ? { image: photo.source, position: `${photo.position_x ?? 50}% ${photo.position_y ?? 50}%`,
      diagnostic: `Month photo ${this.slide + 1}/${album.length}`, caption: photo.label ?? "This Month" } : undefined;
    const fallback = familyHero?.fallback;
    const managedFallback = fallback ? heroFallback(fallback.source,
      `${fallback.position_x ?? 50}% ${fallback.position_y ?? 50}%`) : undefined;
    const fallbackPeriod = preview ? heroPeriod(monthLabelDate, this.config.weekStart, zone) : this.period;
    const legacy = selectHero(this.config, fallbackPeriod, preview ? [] : this.events, now);
    const rotation = selectHero({ ...this.config, overrides: [] }, fallbackPeriod, [], now);
    this.loadSelection([managed, monthPhoto, managedFallback, legacy, rotation,
      this.config.fallback ? heroFallback(this.config.fallback, this.config.imagePosition) : undefined]);
  }

  private loadSelection(selections: (HeroSelection | undefined)[]): void {
    const key = JSON.stringify(selections);
    if (key === this.selectionKey) return;
    this.selectionKey = key;
    const request = ++this.imageRequest;
    const candidates = selections.filter((candidate): candidate is HeroSelection => Boolean(candidate));
    const attempted = new Set<string>();
    const attempt = () => {
      const candidate = candidates.find((item) => !attempted.has(item.image));
      if (!candidate) {
        this.previous = this.shown = undefined;
        return;
      }
      attempted.add(candidate.image);
      const failed = () => {
        if (this.imageRequest !== request || !this.isConnected) return;
        attempt();
      };
      const preload = (url?: string) => {
        if (this.imageRequest !== request || !this.isConnected) return;
        if (!url) { failed(); return; }
        const runtime = { ...candidate, image: url };
        if (this.shown?.image === url) { this.shown = runtime; return; }
        const probe = new Image();
        probe.onload = () => {
          if (this.imageRequest !== request || !this.isConnected) return;
          this.previous = this.shown;
          this.shown = runtime;
        };
        probe.onerror = failed;
        probe.src = url;
      };
      const url = resolveFamilyMedia(this.hass, candidate.image);
      if (typeof url === "string" || url === undefined) preload(url);
      else void url.then(preload);
    };
    attempt();
  }

  render() {
    const image = (selection: HeroSelection, className: string) => html`
      <img class=${className} alt="" src=${selection.image}
        style=${styleMap({ objectPosition: selection.position })}>
    `;
    return html`
      <ha-card style=${styleMap({
        "--hero-height": this.config.height, "--hero-fit": this.config.imageFit,
        "--hero-transition": `${this.config.transition}ms`,
      })}>
        ${this.previous && this.previous.image !== this.shown?.image ? keyed(`old:${this.previous.image}`, image(this.previous, "previous")) : nothing}
        ${this.shown ? keyed(this.shown.image, image(this.shown, "current")) : nothing}
        ${this.config.caption && this.shown ? html`<div class="caption">${this.shown.caption}</div>` : nothing}
        ${this.config.periodOverlay.enabled && this.periodLabel ? html`
          <div class="period-overlay" data-position=${this.config.periodOverlay.position} style=${styleMap({
            "--period-size": `${this.config.periodOverlay.fontSize}px`,
            "--period-weight": this.config.periodOverlay.fontWeight,
          })}>${this.periodLabel}</div>` : nothing}
        ${this.config.debug ? html`<span class="diagnostic">${this.shown?.diagnostic ?? "No hero photo"}</span>` : nothing}
      </ha-card>
    `;
  }

  static styles = css`
    :host { display: block; min-width: 0; max-width: 100%; }
    ha-card {
      position: relative;
      height: var(--hero-height);
      overflow: hidden;
      border: 0;
      border-radius: 14px;
      box-shadow: none;
      background: var(--secondary-background-color, #e0e3e7);
    }
    img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: var(--hero-fit);
    }
    .current { animation: hero-in var(--hero-transition) ease both; }
    .previous { animation: hero-out var(--hero-transition) ease both; }
    @keyframes hero-in { from { opacity: 0; } to { opacity: 1; } }
    @keyframes hero-out { from { opacity: 1; } to { opacity: 0; } }
    .caption {
      position: absolute;
      inset: auto 0 0;
      padding: 24px 14px 10px;
      background: linear-gradient(transparent, rgb(0 0 0 / 55%));
      color: white;
      font-size: 14px;
    }
    .diagnostic {
      position: absolute;
      top: 8px;
      right: 8px;
      max-width: calc(100% - 24px);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      padding: 3px 7px;
      border-radius: 5px;
      background: rgb(0 0 0 / 64%);
      color: white;
      font-size: 11px;
    }
    .period-overlay {
      position: absolute;
      inset: auto 0 0;
      padding: 36px 24px 20px;
      background: linear-gradient(transparent, rgb(0 0 0 / 58%));
      color: white;
      font-size: var(--period-size);
      font-weight: var(--period-weight);
      line-height: 1.15;
      text-shadow: 0 1px 3px rgb(0 0 0 / 58%);
      pointer-events: none;
    }
    .period-overlay[data-position="bottom_center"] { text-align: center; }
    .period-overlay[data-position="bottom_right"] { text-align: right; }
    @media (prefers-reduced-motion: reduce) {
      .current, .previous { animation-duration: 0ms; }
    }
  `;
}
