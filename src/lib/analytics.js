// ─── Analytics & Pixel Tracking ──────────────────────────────────────────────
// Replace META_PIXEL_ID and TIKTOK_PIXEL_ID with your real IDs in production.

const META_PIXEL_ID = "YOUR_META_PIXEL_ID";
const TIKTOK_PIXEL_ID = "YOUR_TIKTOK_PIXEL_ID";

// ── Meta (Facebook) Pixel ─────────────────────────────────────────────────────
export function initMetaPixel() {
    if (typeof window === "undefined" || window.fbq) return;
    (function (f, b, e, v, n, t, s) {
        if (f.fbq) return;
        n = f.fbq = function () {
            n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
        };
        if (!f._fbq) f._fbq = n;
        n.push = n;
        n.loaded = !0;
        n.version = "2.0";
        n.queue = [];
        t = b.createElement(e);
        t.async = !0;
        t.src = v;
        s = b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t, s);
    })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", META_PIXEL_ID);
    window.fbq("track", "PageView");
}

export function trackMetaEvent(event, params = {}) {
    if (typeof window !== "undefined" && window.fbq) {
        window.fbq("track", event, params);
    }
}

// ── TikTok Pixel ──────────────────────────────────────────────────────────────
export function initTikTokPixel() {
    if (typeof window === "undefined" || window.ttq) return;
    (function (w, d, t) {
        w.TiktokAnalyticsObject = t;
        var ttq = (w[t] = w[t] || []);
        ttq.methods = ["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"];
        ttq.setAndDefer = function (t, e) {
            t[e] = function () { t.push([e].concat(Array.prototype.slice.call(arguments, 0))); };
        };
        for (var i = 0; i < ttq.methods.length; i++) ttq.setAndDefer(ttq, ttq.methods[i]);
        ttq.instance = function (t) {
            for (var e = ttq._i[t] || [], n = 0; n < ttq.methods.length; n++) ttq.setAndDefer(e, ttq.methods[n]);
            return e;
        };
        ttq.load = function (e, n) {
            var i = "https://analytics.tiktok.com/i18n/pixel/events.js";
            ttq._i = ttq._i || {};
            ttq._i[e] = [];
            ttq._i[e]._u = i;
            ttq._t = ttq._t || {};
            ttq._t[e] = +new Date();
            ttq._o = ttq._o || {};
            ttq._o[e] = n || {};
            var o = document.createElement("script");
            o.type = "text/javascript";
            o.async = !0;
            o.src = i + "?sdkid=" + e + "&lib=" + t;
            var a = document.getElementsByTagName("script")[0];
            a.parentNode.insertBefore(o, a);
        };
        ttq.load(TIKTOK_PIXEL_ID);
        ttq.page();
    })(window, document, "ttq");
}

export function trackTikTokEvent(event, params = {}) {
    if (typeof window !== "undefined" && window.ttq) {
        window.ttq.track(event, params);
    }
}

// ── Unified CTA tracker ───────────────────────────────────────────────────────
export function trackCTA(label, params = {}) {
    // Base44 analytics
    try {
        import("@/api/base44Client").then(({ base44 }) => {
            base44.analytics.track({ eventName: label, properties: params });
        });
    } catch {}

    // Meta
    trackMetaEvent("Contact", { cta: label, ...params });

    // TikTok
    trackTikTokEvent("Contact", { cta: label, ...params });

    // Google Analytics (if loaded externally)
    if (typeof window !== "undefined" && window.gtag) {
        window.gtag("event", label, params);
    }
}

export function trackPageView(pageName) {
    try {
        import("@/api/base44Client").then(({ base44 }) => {
            base44.analytics.track({ eventName: "page_view", properties: { page: pageName } });
        });
    } catch {}
    if (typeof window !== "undefined" && window.fbq) window.fbq("track", "PageView");
    if (typeof window !== "undefined" && window.ttq) window.ttq.page();
}