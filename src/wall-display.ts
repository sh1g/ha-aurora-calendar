export const WALL_CONTROLS = [
  "show_filters", "show_view_selector", "show_jump_to", "show_today", "show_navigation", "show_calendar_title",
] as const;

type WallControls = Record<typeof WALL_CONTROLS[number], boolean>;
export type WallDisplayConfig = Partial<WallControls> & { enabled?: boolean };

export function wallDisplayOptions(config: Partial<WallControls> & { wall_display?: WallDisplayConfig }) {
  const wall = config.wall_display;
  const enabled = wall?.enabled === true;
  const controls = Object.fromEntries(WALL_CONTROLS.map((key) => {
    const value = enabled ? wall?.[key] ?? config[key] : config[key];
    return [key, typeof value === "boolean" ? value : !enabled];
  })) as WallControls;
  return {
    ...controls,
    enabled,
    showToolbar: WALL_CONTROLS.some((key) => controls[key]),
    showActions: controls.show_view_selector || controls.show_jump_to || controls.show_navigation || controls.show_today,
  };
}

export function wallRowHeights(available: number, required: number[]): number[] {
  if (!required.length) return [];
  const minimum = Math.min(72, available / required.length);
  const demand = required.map((height) => Math.max(minimum, height));
  const total = demand.reduce((sum, height) => sum + height, 0);
  if (total > available) {
    const fixed = minimum * demand.length;
    return demand.map((height) => minimum + (height - minimum) * (available - fixed) / (total - fixed));
  }
  const sorted = [...demand].sort((a, b) => b - a);
  let remaining = available;
  let share = remaining / sorted.length;
  for (const [index, height] of sorted.entries()) {
    if (height <= share || index === sorted.length - 1) break;
    remaining -= height;
    share = remaining / (sorted.length - index - 1);
  }
  return demand.map((height) => Math.max(height, share));
}

export function completeWallItems(bottoms: number[], available: number, overflowHeight: number): number {
  if (bottoms.every((bottom) => bottom <= available)) return bottoms.length;
  const firstOverflow = bottoms.findIndex((bottom) => bottom > available - overflowHeight);
  return firstOverflow < 0 ? bottoms.length : firstOverflow;
}
