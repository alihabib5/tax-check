import { defaultState, restoreState, type AppState } from "@/utils/appState";

// The scenario travels in the URL hash. Browsers never send the hash to a server, so nothing leaves the device.
const PREFIX = "#s=";
const MAX_HASH = 4000; // shortcut: refuse absurdly long hashes; a real scenario is well under 1 KB

const toB64 = (text: string): string => {
  const bytes = new TextEncoder().encode(text);
  let bin = "";
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
};

const fromB64 = (b64: string): string => {
  const bin = atob(b64.replace(/-/g, "+").replace(/_/g, "/"));
  return new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
};

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);

/** Keep only what differs from the defaults, so links stay short. restoreState fills the rest back in. */
function diff(value: unknown, base: unknown): unknown {
  if (isObj(value) && isObj(base)) {
    const out: Record<string, unknown> = {};
    for (const k of Object.keys(value)) {
      const d = diff(value[k], base[k]);
      if (d !== undefined) out[k] = d;
    }
    return Object.keys(out).length ? out : undefined;
  }
  return JSON.stringify(value) === JSON.stringify(base) ? undefined : value;
}

export function encodeState(s: AppState): string {
  return PREFIX + toB64(JSON.stringify(diff(s, defaultState) ?? {}));
}

/** Returns a clean AppState from a location hash, or null when it is not a TaxCheck link. */
export function readShareHash(hash: string): AppState | null {
  if (!hash.startsWith(PREFIX) || hash.length > MAX_HASH) return null;
  try {
    return restoreState(JSON.parse(fromB64(hash.slice(PREFIX.length))));
  } catch {
    return null;
  }
}
