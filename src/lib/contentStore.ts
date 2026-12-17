import { notifyAdmin } from "../admin/utils/adminNotifications";
import { api } from "./api";
import { shrinkImage } from "./shrinkImage";

export const CONTENT_EVENT = "aadharshila-content";

let cache: Record<string, unknown> = {};
let isAdmin = false;
const timers: Record<string, number> = {};
const uploaded = new Map<string, string>();
let queue = Promise.resolve();

export async function loadContent() {
  try {
    const data = await api("/content", { signal: AbortSignal.timeout(8000) });
    cache = data.content;
    isAdmin = data.isAdmin;
  } catch (err) {
    console.error("Could not load content", err);
  }
  if (!isAdmin) window.localStorage.removeItem("aadharshila-demo-admin-auth");
}

export function readContent<T>(key: string, fallback: T): T {
  return key in cache ? (cache[key] as T) : fallback;
}

// Replaces newly chosen images with Cloudinary links
async function uploadImages(value: unknown): Promise<unknown> {
  if (typeof value === "string" && value.startsWith("data:image/")) {
    if (!uploaded.has(value)) {
      const body = new FormData();
      body.append("image", await shrinkImage(value));
      const result = await api("/comparisons/image", { method: "POST", body });
      uploaded.set(value, result.url);
    }
    return uploaded.get(value);
  }
  if (Array.isArray(value)) return Promise.all(value.map(uploadImages));
  if (value && typeof value === "object") {
    const entries = Object.entries(value).map(async ([k, v]) => [k, await uploadImages(v)]);
    return Object.fromEntries(await Promise.all(entries));
  }
  return value;
}

export function saveContent(key: string, value: unknown) {
  if (!isAdmin) {
    notifyAdmin("Not saved. Please sign in again.", "warning");
    return;
  }
  cache[key] = value;
  window.dispatchEvent(new CustomEvent(CONTENT_EVENT, { detail: { key } }));

  window.clearTimeout(timers[key]);
  timers[key] = window.setTimeout(() => {
    queue = queue.then(async () => {
      try {
        const data = await uploadImages(cache[key]);
        await api(`/content/${key}`, { method: "PUT", body: JSON.stringify({ data }) });
      } catch (err) {
        console.error(err);
        notifyAdmin("Could not save to the server.", "warning");
      }
    });
  }, 500);
}