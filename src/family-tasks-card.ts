import { LitElement, css, html, nothing, type PropertyValues } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { repeat } from "lit/directives/repeat.js";
import type { HassConnection, HassEntityState, HassUnsubscribe, HomeAssistant } from "./types.js";
import { FamilySubscription, type FamilyProfile } from "./family-profile.js";

const record = (value: unknown): Record<string, unknown> =>
  value && typeof value === "object" && !Array.isArray(value) ? value as Record<string, unknown> : {};

export function normalizeTaskConfig(value: unknown) {
  const config = record(value);
  const columns = Array.isArray(config.columns) ? config.columns.slice(0, 3) : [];
  return {
    columns: columns.map((entry) => {
      const column = record(entry);
      const limit = typeof column.max_items === "number" && Number.isFinite(column.max_items)
        ? Math.max(1, Math.floor(column.max_items)) : undefined;
      return {
        name: typeof column.name === "string" && column.name.trim() ? column.name.trim() : "Tasks",
        icon: typeof column.icon === "string" && /^mdi:[a-z0-9-]+$/.test(column.icon) ? column.icon : "mdi:format-list-checks",
        entity: typeof column.entity === "string" && /^todo\.[a-z0-9_]+$/.test(column.entity) ? column.entity : undefined,
        maxItems: limit,
      };
    }),
    showCounts: config.show_counts !== false,
    showDue: config.show_due !== false,
    compact: config.compact !== false,
  };
}

interface TaskCapacity { rows: number; rowsWithFooter: number }

export function taskCapacity(height: number, row: number, footer: number): TaskCapacity {
  if (row <= 0) return { rows: 0, rowsWithFooter: 0 };
  return {
    rows: Math.max(0, Math.floor(height / row)),
    rowsWithFooter: Math.max(0, Math.floor((height - footer) / row)),
  };
}

export function visibleTaskCount(items: number, capacity: TaskCapacity, limit = Infinity, hasStatus = false): number {
  return !hasStatus && items <= capacity.rows && items <= limit
    ? items : Math.min(items, limit, capacity.rowsWithFooter);
}

interface TaskItem { uid: string; summary: string; due?: string }
type TodoPayload = { items?: unknown };
interface ListState {
  entity: string;
  source: HassEntityState;
  unsubscribe?: HassUnsubscribe;
  revision: number;
  subscribed: boolean;
  items?: TaskItem[];
}

function openItems(payload?: TodoPayload): TaskItem[] {
  if (!Array.isArray(payload?.items)) return [];
  const seen = new Set<string>();
  return payload.items.flatMap((raw): TaskItem[] => {
    const { uid, summary, status, due } = record(raw);
    if (status !== "needs_action" || typeof uid !== "string" || typeof summary !== "string" || seen.has(uid)) return [];
    seen.add(uid);
    return [{ uid, summary, due: typeof due === "string" ? due : undefined }];
  });
}

@customElement("aurora-family-tasks-card")
export class AuroraFamilyTasksCard extends LitElement {
  @property({ attribute: false }) hass?: HomeAssistant;
  @state() private config = normalizeTaskConfig({});
  @state() private capacities: TaskCapacity[] = [];
  private lists = new Map<string, ListState>();
  private pending = new Set<string>();
  private errors = new Map<string, string>();
  private completed = new Map<string, string>();
  private connection?: HassConnection;
  private resize?: ResizeObserver;
  private itemAreas: HTMLElement[] = [];
  private profileName?: string;
  private baseConfig: Record<string, unknown> = {};
  private familyTasks?: FamilyProfile["tasks"];

  constructor() {
    super();
    new FamilySubscription(this, () => this.profileName, ({ profile }) => {
      this.familyTasks = profile.tasks;
      this.config = normalizeTaskConfig({ ...this.baseConfig, ...this.familyTasks });
    });
  }

  static getStubConfig() { return { type: "custom:aurora-family-tasks-card", columns: [] }; }
  getCardSize() { return 4; }

  setConfig(config: unknown): void {
    this.baseConfig = record(config);
    const name = this.baseConfig.family_profile;
    if (name !== this.profileName) this.familyTasks = undefined;
    this.profileName = typeof name === "string" ? name : undefined;
    this.config = normalizeTaskConfig({ ...this.baseConfig, ...this.familyTasks });
  }

  connectedCallback(): void {
    super.connectedCallback();
    if (typeof ResizeObserver !== "undefined") this.resize = new ResizeObserver(this.measureCapacity);
    this.requestUpdate();
    this.syncLists();
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.resize?.disconnect();
    this.resize = undefined;
    this.itemAreas = [];
    this.capacities = [];
    for (const entity of this.lists.keys()) this.removeList(entity);
  }

  protected updated(changed: PropertyValues<this>): void {
    if (changed.has("hass") || (changed as Map<string, unknown>).has("config")) this.syncLists();
    const areas = Array.from(this.shadowRoot!.querySelectorAll<HTMLElement>(".item-area"));
    for (const area of this.itemAreas) if (!areas.includes(area)) this.resize?.unobserve(area);
    for (const area of areas) if (!this.itemAreas.includes(area)) this.resize?.observe(area);
    this.itemAreas = areas;
    this.measureCapacity();
  }

  private measureCapacity = (): void => {
    if (!this.isConnected) return;
    const next = this.itemAreas.map((area) => {
      const row = area.querySelector(".measure .task-row")!.getBoundingClientRect();
      const footer = area.querySelector(".measure .foot")!.getBoundingClientRect();
      return taskCapacity(area.getBoundingClientRect().height, row.height, footer.bottom - row.bottom);
    });
    if (next.length !== this.capacities.length || next.some(({ rows, rowsWithFooter }, i) =>
      rows !== this.capacities[i].rows || rowsWithFooter !== this.capacities[i].rowsWithFooter,
    )) this.capacities = next;
  };

  private removeList(entity: string): void {
    const unsubscribe = this.lists.get(entity)?.unsubscribe;
    this.lists.delete(entity);
    this.errors.delete(entity);
    this.completed.delete(entity);
    if (unsubscribe) void Promise.resolve(unsubscribe()).catch(() => undefined);
  }

  private syncLists(): void {
    const hass = this.hass;
    if (!this.isConnected || !hass) return;
    const entities = new Set(this.config.columns.map((column) => column.entity));
    let changed = false;
    for (const entity of this.lists.keys()) {
      if (this.connection !== hass.connection || !entities.has(entity) || !this.available(entity)) {
        this.removeList(entity);
        changed = true;
      }
    }
    this.connection = hass.connection;
    for (const entity of entities) {
      if (!entity || !this.available(entity)) continue;
      const source = hass.states[entity];
      const old = this.lists.get(entity);
      if (old) {
        if (!old.subscribed && old.source !== source) void this.fetchItems(old);
        old.source = source;
        continue;
      }
      const list: ListState = { entity, source, revision: 0, subscribed: !!hass.connection?.subscribeMessage };
      this.lists.set(entity, list);
      if (hass.connection?.subscribeMessage) {
        void hass.connection.subscribeMessage<TodoPayload>((payload) => {
          if (this.lists.get(entity) !== list) return;
          list.revision++;
          list.items = openItems(payload);
          this.requestUpdate();
        }, { type: "todo/item/subscribe", entity_id: entity }).then((unsubscribe) => {
          if (this.lists.get(entity) === list) list.unsubscribe = unsubscribe;
          else return unsubscribe();
        }).catch(() => {
          if (this.lists.get(entity) !== list) return;
          list.subscribed = false;
          void this.fetchItems(list);
        });
      } else {
        void this.fetchItems(list);
      }
    }
    if (changed) this.requestUpdate();
  }

  private available(entity: string): boolean {
    const state = this.hass?.states[entity]?.state;
    return !!state && state !== "unavailable" && state !== "unknown";
  }

  private async fetchItems(list: ListState): Promise<void> {
    const revision = ++list.revision;
    let items: TaskItem[] | undefined;
    try {
      items = openItems(await this.hass!.callWS<TodoPayload>({ type: "todo/item/list", entity_id: list.entity }));
    } catch {
      if (list.items) return;
    }
    if (this.lists.get(list.entity) === list && list.revision === revision) {
      list.items = items;
      this.requestUpdate();
    }
  }

  private async updateTask(entity: string, uid: string, status: "completed" | "needs_action"): Promise<void> {
    const key = JSON.stringify([entity, uid]);
    const list = this.lists.get(entity);
    if (!list || this.pending.has(key)) return;
    this.pending.add(key);
    this.errors.delete(entity);
    this.requestUpdate();
    try {
      await this.hass!.callService("todo", "update_item", { item: uid, status }, { entity_id: entity });
      if (this.lists.get(entity) === list) {
        if (status === "completed") this.completed.set(entity, uid);
        else if (this.completed.get(entity) === uid) this.completed.delete(entity);
        await this.fetchItems(list);
      }
    } catch {
      if (this.lists.get(entity) === list) {
        this.errors.set(entity, status === "completed" ? "Couldn’t complete task" : "Couldn’t undo completion");
      }
    } finally {
      this.pending.delete(key);
      this.requestUpdate();
    }
  }

  private dueLabel(due: string | undefined): string {
    if (!due || !this.config.showDue) return "";
    const dateOnly = /^\d{4}-\d{2}-\d{2}$/.test(due);
    const date = new Date(dateOnly ? `${due}T00:00:00Z` : due);
    if (!Number.isFinite(date.getTime())) return "";
    return new Intl.DateTimeFormat(this.hass?.locale?.language, {
      month: "short", day: "numeric", timeZone: dateOnly ? "UTC" : undefined,
    }).format(date);
  }

  render() {
    if (!this.config.columns.length) return nothing;
    return html`<ha-card class=${this.config.compact ? "compact" : ""} style="--task-columns: ${this.config.columns.length}">
      <div class="columns">${this.config.columns.map((column, index) => {
        const entity = column.entity;
        const items = entity && this.available(entity) ? this.lists.get(entity)?.items : undefined;
        const features = entity ? this.hass?.states[entity]?.attributes.supported_features : undefined;
        const canUpdate = typeof features !== "number" || !!(features & 4);
        const capacity = this.capacities[index];
        const error = entity && this.errors.get(entity);
        const completed = entity && this.completed.get(entity);
        const visible = items && capacity ? visibleTaskCount(items.length, capacity, column.maxItems, !!(error || completed)) : 0;
        const extra = items && capacity ? items.length - visible : 0;
        return html`<section>
          <header><ha-icon .icon=${column.icon} aria-hidden="true"></ha-icon>
            <h2>${column.name}</h2>
            ${this.config.showCounts && items ? html`<span class="count" aria-label=${`${items.length} open`}>${items.length}</span>` : nothing}
          </header>
          <div class=${completed ? "item-area has-undo" : "item-area"}>
          <div class="measure" aria-hidden="true"><div class="task-row"></div><div class="foot">+ 1 more</div></div>
          ${items?.length ? html`<ul>${repeat(items.slice(0, visible), (item) => item.uid, (item) => {
            const due = this.dueLabel(item.due);
            return html`<li class="task-row">
              <button type="button" aria-label=${`Complete ${item.summary}`} title=${`Complete ${item.summary}`}
                ?disabled=${!canUpdate || this.pending.has(JSON.stringify([entity, item.uid]))}
                @click=${() => void this.updateTask(entity!, item.uid, "completed")}></button>
              <span class="summary" title=${item.summary}>${item.summary}</span>
              ${due ? html`<span class="due" title=${`Due ${due}`}>${due}</span>` : nothing}
            </li>`;
          })}</ul>` : html`<div class="empty">${items ? "All done" : "Unavailable"}</div>`}
          ${extra > 0 || error || completed ? html`<div class="foot">
            <span role=${error ? "status" : "none"}>${extra > 0 ? `+ ${extra} more` : ""}${extra > 0 && error ? " · " : ""}${error ?? ""}</span>
            ${completed ? html`<button class="undo" type="button"
              ?disabled=${!canUpdate || this.pending.has(JSON.stringify([entity, completed]))}
              @click=${() => void this.updateTask(entity!, completed, "needs_action")}>Undo</button>` : nothing}
          </div>` : nothing}
          </div>
        </section>`;
      })}</div>
    </ha-card>`;
  }

  static styles = css`
    :host { display: block; min-width: 0; max-width: 100%; container-type: inline-size; }
    ha-card { --task-row-height: 42px; box-sizing: border-box; height: clamp(270px, 19vh, 360px); min-width: 0; border-radius: 14px; box-shadow: none; }
    ha-card.compact { --task-row-height: 39px; }
    ha-card:not(.compact) { min-height: 290px; }
    .columns { height: 100%; display: grid; grid-template-columns: repeat(var(--task-columns), minmax(0, 1fr)); }
    section { min-width: 0; min-height: 0; padding: 12px 14px; display: flex; flex-direction: column; }
    section + section { border-inline-start: 1px solid var(--divider-color, #dadde0); }
    section:nth-child(1) { --task-accent: #387451; }
    section:nth-child(2) { --task-accent: #3674a3; }
    section:nth-child(3) { --task-accent: #a16a3e; }
    header { display: flex; gap: 8px; align-items: center; min-height: 25px; flex: none; margin-block-end: 5px; }
    ha-icon { --mdc-icon-size: 18px; color: var(--task-accent); flex: none; }
    h2 { font-size: 20px; font-weight: 650; margin: 0; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .count, .due, .foot, .empty { color: var(--secondary-text-color, #555e65); font-size: 14px; }
    .count { margin-inline-start: auto; }
    .item-area { position: relative; flex: 1; min-height: 0; display: flex; flex-direction: column; }
    .measure { position: absolute; inset: 0 auto auto 0; visibility: hidden; pointer-events: none; }
    ul { margin: 0; padding: 0; list-style: none; flex: none; }
    .task-row { display: flex; align-items: center; gap: 7px; box-sizing: border-box; height: var(--task-row-height); min-width: 0; border-block-end: 1px solid var(--divider-color, #dadde0); }
    li:last-child { border-block-end-color: transparent; }
    .task-row button { border: 0; background: none; color: var(--task-accent); border-radius: 3px; padding: 0; width: 24px; height: 26px; flex: none; display: grid; place-items: center; cursor: pointer; }
    .task-row button::before { content: ""; width: 12px; height: 12px; border: 1px solid currentColor; border-radius: 3px; }
    button:disabled { opacity: .45; cursor: default; }
    .summary { min-width: 0; font-size: 17px; line-height: 1.05; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
    .due { margin-inline-start: auto; white-space: nowrap; flex: none; }
    .foot { margin-block-start: 5px; flex: none; display: flex; align-items: center; gap: 6px; }
    .has-undo .foot { min-height: var(--task-footer-height, 26px); }
    .foot span { min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .undo { border: 0; background: none; color: var(--primary-color); padding: 0 6px; min-height: var(--task-footer-height, 26px); cursor: pointer; }
    .empty { flex: 1; display: grid; place-items: center; }
    @container (max-width: 540px) {
      ha-card { height: auto; }
      .columns { height: auto; grid-template-columns: minmax(0, 1fr); grid-auto-rows: 270px; }
      section + section { border-inline-start: 0; border-block-start: 1px solid var(--divider-color, #dadde0); }
    }
    @media (hover: none) and (pointer: coarse) {
      ha-card { --task-footer-height: 36px; }
      .task-row button { width: 36px; height: 36px; }
    }
  `;
}
