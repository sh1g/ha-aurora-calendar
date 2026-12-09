import type { HomeAssistant } from "./types.js";

export function stableLocalPhoto(input: unknown): input is string {
  if (typeof input !== "string" || !/^media-source:\/\/(?:image_upload|media_source)\/[^?#\\\s]+$/.test(input)) return false;
  try {
    const path = decodeURIComponent(input.slice(input.indexOf("/", "media-source://".length) + 1));
    return !/[\\\u0000-\u001f\u007f]/.test(path) && !path.split("/").includes("..");
  } catch {
    return false;
  }
}

const cache = new WeakMap<object, Map<string, { expiry: number; result: Promise<string | undefined> }>>();
export function resolveFamilyMedia(hass: HomeAssistant | undefined, source: string): string | Promise<string | undefined> | undefined {
  if (!stableLocalPhoto(source)) {
    if (/^(?:\/local\/|https:\/\/)/i.test(source) && !/[\\\u0000-\u001f]/.test(source)) return source;
    return;
  }
  if (!hass) return;
  const key = hass.connection ?? hass;
  let entries = cache.get(key);
  if (!entries) { entries = new Map(); cache.set(key, entries); }
  const old = entries.get(source);
  if (old && old.expiry > Date.now()) return old.result;
  const result = hass.callWS<{ url: string }>({ type: "media_source/resolve_media", media_content_id: source })
    .then(({ url }) => {
      if (typeof url !== "string" || !/^\/(?!\/)/.test(url) || url.includes("\\")) return undefined;
      return hass.hassUrl?.(url) ?? url;
    }).catch(() => undefined);
  if (entries.size >= 100) entries.clear();
  entries.set(source, { expiry: Date.now() + 10 * 60_000, result });
  return result;
}
