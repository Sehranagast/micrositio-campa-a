// analytics.js — UTM, clics, scroll-depth, envío opcional por Beacon
// y reenvío a GA4 (gtag) y Meta Pixel (fbq) si están definidos.
const STORAGE_KEY = "campaign_events_v1";

export function initAnalytics() {
  captureUTM();
  setupScrollDepth();
  setupOutboundClicks();
}

export function trackEvent({ category, action, label = "", value = 0 }) {
  const evt = {
    ts: Date.now(),
    category,
    action,
    label,
    value,
    path: location.pathname,
    utm: getUTM(),
  };
  console.debug("[analytics]", evt);
  const arr = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  arr.push(evt);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(arr));

  // Beacon opcional
  if (window.__ANALYTICS_ENDPOINT) {
    try {
      navigator.sendBeacon(
        window.__ANALYTICS_ENDPOINT,
        new Blob([JSON.stringify(evt)], { type: "application/json" })
      );
    } catch {}
  }
  // GA4 (gtag)
  if (typeof window.gtag === "function") {
    try {
      window.gtag("event", action || "interaction", {
        event_category: category,
        event_label: label,
        value,
      });
    } catch {}
  }
  // Meta Pixel (fbq)
  if (typeof window.fbq === "function") {
    try {
      window.fbq("trackCustom", action || "Interaction", {
        category,
        label,
        value,
      });
    } catch {}
  }
}

function captureUTM() {
  const p = new URLSearchParams(location.search);
  const utm = {
    source: p.get("utm_source") || "",
    medium: p.get("utm_medium") || "",
    campaign: p.get("utm_campaign") || "",
    content: p.get("utm_content") || "",
    term: p.get("utm_term") || "",
  };
  sessionStorage.setItem("utm", JSON.stringify(utm));
}
function getUTM() {
  try {
    return JSON.parse(sessionStorage.getItem("utm") || "{}");
  } catch {
    return {};
  }
}

function setupScrollDepth() {
  let maxDepth = 0;
  const onScroll = () => {
    const scrolled =
      (window.scrollY + window.innerHeight) / document.body.scrollHeight;
    const pct = Math.floor(scrolled * 100);
    if (pct >= maxDepth + 25) {
      // 25, 50, 75, 100
      maxDepth = pct;
      trackEvent({
        category: "Engagement",
        action: "ScrollDepth",
        label: pct + "%",
      });
      if (pct >= 100) window.removeEventListener("scroll", onScroll);
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
}

function setupOutboundClicks() {
  document.addEventListener(
    "click",
    (e) => {
      const a = e.target.closest("a");
      if (!a) return;
      const outbound = a.host && a.host !== location.host;
      if (outbound) {
        trackEvent({ category: "Outbound", action: "Click", label: a.href });
      }
    },
    { passive: true }
  );
}
