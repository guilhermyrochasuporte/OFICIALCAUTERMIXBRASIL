// Meta Pixel helper with consent gating + event ID dedupe support (for Conversions API)
export const META_PIXEL_ID = "1291768882405598";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    __metaConsent?: "granted" | "revoked";
  }
}

export function genEventId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export function fbqTrack(
  event: string,
  params: Record<string, unknown> = {},
  opts: { eventID?: string; custom?: boolean } = {},
) {
  if (typeof window === "undefined" || !window.fbq) return;
  if (window.__metaConsent === "revoked") return;
  const eventID = opts.eventID ?? genEventId();
  window.fbq(opts.custom ? "trackCustom" : "track", event, params, { eventID });
}

export function grantMetaConsent() {
  if (typeof window === "undefined") return;
  window.__metaConsent = "granted";
  try { localStorage.setItem("meta_consent", "granted"); } catch {}
  if (window.fbq) {
    window.fbq("consent", "grant");
    window.fbq("track", "PageView", {}, { eventID: genEventId() });
  }
}

export function revokeMetaConsent() {
  if (typeof window === "undefined") return;
  window.__metaConsent = "revoked";
  try { localStorage.setItem("meta_consent", "revoked"); } catch {}
  if (window.fbq) window.fbq("consent", "revoke");
}

export function readStoredConsent(): "granted" | "revoked" | null {
  if (typeof window === "undefined") return null;
  try {
    const v = localStorage.getItem("meta_consent");
    if (v === "granted" || v === "revoked") return v;
  } catch {}
  return null;
}
