document.addEventListener('DOMContentLoaded', () => {
    const thumbs = document.querySelectorAll('.thumbs img');
    if (thumbs.length > 0) {
        // Set first thumb as active by default
        thumbs[0].classList.add('active');
        
        thumbs.forEach(img => {
            img.addEventListener('click', () => {
                const layout = img.closest('.product-layout');
                const main = layout.querySelector('.main-product-img');
                if (main) {
                    main.src = img.src;
                    // Update active state
                    thumbs.forEach(t => t.classList.remove('active'));
                    img.classList.add('active');
                }
            });
        });
    }
});

// HSONE GA4 inquiry events. No form fields, contact values, filenames or URL
// query strings are transmitted by this module. Existing form POST is untouched.
(function () {
    "use strict";
    if (window.__hsoneInquiryTrackingV1) return;
    window.__hsoneInquiryTrackingV1 = true;
    if (!["www.hsoneglobal.com", "hsoneglobal.com"].includes(location.hostname) || window["ga-disable-G-NR7TS96695"] === true) return;

    const knownRoutes = new Set(["/","/brand/","/custom-screen-protector/","/factory-tour/","/iphone-18-pro-pro-max-screen-protector/","/knowledge-center/","/knowledge-center/20-degree-privacy-screen-protector-68-transmittance/","/knowledge-center/3d-hot-bent-iphone-screen-protector-kk9-corning-ar/","/knowledge-center/ar-anti-reflective-screen-protector-oem-buying-guide/","/knowledge-center/best-iphone-18-screen-protector-guide/","/knowledge-center/best-iphone-screen-protector-reddit-guide/","/knowledge-center/foldable-iphone-inner-cover-screen-protection-oem-guide-2026/","/knowledge-center/huawei-band-11-pmma-screen-protector/","/knowledge-center/iphone-18-fold-protection/","/knowledge-center/iphone-18-pro-max-foldable-screen-protector-reddit-guide/","/knowledge-center/iphone-18-pro-max-screen-protector-manufacturer/","/knowledge-center/iphone-18-pro-privacy-screen-protector-face-id/","/knowledge-center/iphone-18-pro-privacy-screen-protector-prelaunch-guide/","/knowledge-center/iphone-18-pro-screen-protector-guide/","/knowledge-center/iphone-18-red-light-screen-protector/","/knowledge-center/iphone-18-screen-protector-guide/","/knowledge-center/iphone-20-screen-protector-3d-hot-bent-glass/","/knowledge-center/iphone-fold-screen-protector-oem-guide-2026/","/knowledge-center/macbook-neo-privacy-screen/","/knowledge-center/oem-iphone-18-screen-protector-manufacturer/","/knowledge-center/oem-quantum-red-light-screen-protector-manufacturer/","/knowledge-center/privacy-screen-protector-manufacturer-oem-guide/","/knowledge-center/quantum-dot-red-light-screen-protector/","/knowledge-center/red-light-screen-protector-iphone-18-pro-max-foldable-2026/","/knowledge-center/samsung-galaxy-s26-ultra-screen-protectors/","/knowledge-center/why-quantum-dot-red-light-screen-protectors/","/knowledge-center/why-red-light-screen-protectors-iphone-18/","/knowledge-center/will-iphone-17-pro-screen-protectors-fit-iphone-18-pro/","/oem-odm/","/oem-screen-protector-manufacturer/","/privacy-screen-protector-manufacturer/","/private-label-screen-protector/","/products/","/products/ipad-screen-protectors/","/products/ipad-screen-protectors/2-5d-clear-ag-screen-protector/","/products/ipad-screen-protectors/2-5d-clear-anti-bluelight-glass-screen-protector/","/products/ipad-screen-protectors/2-5d-clear-anti-bluelight-screen-protector/","/products/ipad-screen-protectors/2-5d-clear-ar-screen-protector-7/","/products/ipad-screen-protectors/2-5d-clear-ar-screen-protector/","/products/ipad-screen-protectors/2-5d-clear-screen-protector-8/","/products/ipad-screen-protectors/2-5d-clear-screen-protector/","/products/ipad-screen-protectors/2d-clear-ag-ar-screen-protector/","/products/ipad-screen-protectors/2d-clear-ag-glass-screen-protector/","/products/ipad-screen-protectors/paper-like-screen-protector/","/products/laptop-screen-protectors/","/products/laptop-screen-protectors/laptop-monitor-buckle-design-anti-spy-and-anti-blue-light-screen-protector/","/products/laptop-screen-protectors/macbook-laptop-monitor-magnetic-anti-spy-and-anti-blue-light-screen-protector/","/products/laptop-screen-protectors/macbook-laptop-monitor-nano-washable-screen-protector/","/products/phone-screen-protectors/","/products/phone-screen-protectors/20-degree-privacy-ar-screen-protector-for-iphone-series/","/products/phone-screen-protectors/20-degree-privacy-screen-protector-for-iphone-series/","/products/phone-screen-protectors/28-degree-privacy-ar-screen-protector-for-iphone-series/","/products/phone-screen-protectors/28-degree-privacy-matte-screen-protector-for-iphone-series/","/products/phone-screen-protectors/28-degree-privacy-screen-protector-for-iphone-series/","/products/phone-screen-protectors/28-degree-privacy-screen-protector-for-samsung-s-series/","/products/phone-screen-protectors/360-degree-privacy-ar-screen-protector-for-iphone-series/","/products/phone-screen-protectors/360-degree-privacy-screen-protector-for-iphone-series/","/products/phone-screen-protectors/3d-hot-bending-full-glue-screen-protector-for-big-curved-phone-series/","/products/phone-screen-protectors/ar-3d-hot-bending-full-glue-screen-protector-for-big-curved-phone-series/","/products/phone-screen-protectors/ar-anti-reflective-screen-protector-for-iphone-series/","/products/phone-screen-protectors/ar-screen-protector-for-samsung-s-series/","/products/phone-screen-protectors/ceramic-screen-protector-for-iphone-series/","/products/phone-screen-protectors/clear-screen-protector-for-iphone-series/","/products/phone-screen-protectors/clear-screen-protector-for-samsung-s-series/","/products/phone-screen-protectors/corning-3x-screen-protector-for-iphone-series/","/products/phone-screen-protectors/dlc-screen-protector-for-iphone-series/","/products/phone-screen-protectors/dragon-armor-screen-protector-for-iphone-series/","/products/phone-screen-protectors/edge-armor-metail-frame-screen-protector-for-iphone-sereis/","/products/phone-screen-protectors/matte-ar-screen-protector-for-iphone-series/","/products/phone-screen-protectors/matte-screen-protector-for-iphone-series/","/products/phone-screen-protectors/product-10/","/products/phone-screen-protectors/rpf-60-anti-bluelight-ar-screen-protector-for-iphone-series/","/products/phone-screen-protectors/rpf-60-anti-bluelight-screen-protector-for-iphone-series/","/products/phone-screen-protectors/rpf-80-anti-bluelight-ar-screen-protector-for-iphone-series/","/products/phone-screen-protectors/rpf-80-anti-bluelight-screen-protector-for-iphone-series/","/products/phone-screen-protectors/sappire-screen-protector-for-iphone-series/","/products/premium-lens-protectors/","/products/premium-lens-protectors/corning-0-50mm-camera-style-ambilight-base-lens-protector-for-iphone-series/","/products/premium-lens-protectors/corning-0-50mm-camera-style-frosted-metal-base-lens-protector-for-iphone-series/","/products/premium-lens-protectors/corning-0-50mm-camera-style-lens-protector-for-iphone-series/","/products/premium-lens-protectors/corning-0-50mm-eagle-eyes-ambilight-base-lens-protector-for-iphone-series/","/products/premium-lens-protectors/corning-0-50mm-eagle-eyes-frosted-metal-base-lens-protector-for-iphone-series/","/products/premium-lens-protectors/corning-0-50mm-eagle-eyes-lens-protector-for-iphone-series/","/products/premium-lens-protectors/corning-0-50mm-eagle-eyes-lens-protector-for-samsung-s26-series/","/products/premium-lens-protectors/sappire-0-58mm-eagle-eyes-lens-protector-for-iphone-series/","/products/premium-lens-protectors/sappire-0-58mm-eagle-eyes-lens-protector-for-samsung-s26-series/","/products/watch-screen-protectors/","/products/watch-screen-protectors/3d-hot-bending-0-15mm-ceramic-ar2-0-watch-screen-protector/","/products/watch-screen-protectors/3d-hot-bending-0-15mm-ceramic-watch-screen-protector/","/products/watch-screen-protectors/99-9999-gia-certified-sapphire-watch-screen-protector/","/products/watch-screen-protectors/corning-glass-ar2-0-watch-screen-protector/","/products/watch-screen-protectors/corning-glass-watch-screen-protector/","/resources/","/support/","/support/thanks.html","/tempered-glass-manufacturer/","/wholesale-screen-protector-supplier/"]);
    const INTENT_KEY = "hsone_inquiry_intent_v1";
    const PENDING_KEY = "hsone_pending_inquiry_v1";
    const MAX_AGE = 30 * 60 * 1000;

    function route(path) {
        if (typeof path !== "string") return "";
        path = path.replace(/\/index\.html$/i, "/");
        if (path !== "/" && !path.endsWith("/") && !path.endsWith(".html")) path += "/";
        return knownRoutes.has(path) ? path : "";
    }
    function ownCurrentRoute() {
        const path = route(location.pathname);
        if (path) return path;
        // New static articles can self-identify through a matching canonical.
        // Use no query string and never a user-provided form value.
        const canonical = document.querySelector('link[rel="canonical"]');
        if (canonical) {
            try {
                const declared = new URL(canonical.href, location.origin);
                const clean = location.pathname.replace(/\/index\.html$/i, "/").replace(/\/?$/, "/");
                if (declared.origin === location.origin && declared.pathname.replace(/\/?$/,"/") === clean &&
                    /^\/(?:knowledge-center|products)\/[a-z0-9/-]+\/$/.test(clean)) return clean;
            } catch (_) {}
        }
        return "/unknown/";
    }
    function safeContextPath(path) {
        // Known static paths are retained; a newly published canonical path
        // may be retained from the prior page within this same-tab session.
        return route(path) || (typeof path === "string" && /^\/(?:knowledge-center|products)\/[a-z0-9/-]+\/$/.test(path) ? path : "");
    }
    function referrerRoute() {
        try {
            const ref = new URL(document.referrer);
            return ref.origin === location.origin ? route(ref.pathname) : "";
        } catch (_) { return ""; }
    }
    function read(key) {
        try {
            const item = JSON.parse(sessionStorage.getItem(key) || "null");
            if (!item || typeof item.at !== "number" || Date.now() - item.at > MAX_AGE || Date.now() < item.at) return null;
            const origin = safeContextPath(item.origin);
            if (!origin) return null;
            const intent = ["sample","quote","sample_and_quote","project","contact","catalog","unknown"].includes(item.intent) ? item.intent : "unknown";
            const line = ["AR","AR_3D","3D_hot_bent","privacy","red_light","lens","tablet","laptop","watch","other"].includes(item.line) ? item.line : "other";
            return { origin, intent, line, at: item.at };
        } catch (_) { return null; }
    }
    function write(key, item) {
        try { sessionStorage.setItem(key, JSON.stringify({ ...item, at: Date.now() })); } catch (_) {}
    }
    function clear(key) {
        try { sessionStorage.removeItem(key); } catch (_) {}
    }
    function productLine(path, label = "") {
        const t = (path + " " + label).toLowerCase();
        const ar = /(?:^|[\/\s-])ar(?:$|[\/\s-])|anti[-\s]?reflect/.test(t);
        const bent = /3d[-\s]|hot[-\s]?bent|hot[-\s]?bending/.test(t);
        if (ar && bent) return "AR_3D";
        if (ar) return "AR";
        if (bent) return "3D_hot_bent";
        if (/privacy|anti[-\s]?spy|防窥/.test(t)) return "privacy";
        if (/red[-\s]?light|quantum[-\s]?dot/.test(t)) return "red_light";
        if (/lens[-\s]|camera[-\s]|sapphire/.test(t)) return "lens";
        if (/ipad|tablet/.test(t)) return "tablet";
        if (/laptop|macbook|monitor/.test(t)) return "laptop";
        if (/watch/.test(t)) return "watch";
        return "other";
    }
    function labelIntent(label, destination) {
        const sample = /\bsamples?\b/i.test(label);
        const quote = /\b(?:quote|quotation|rfq|inquir(?:e|y|ies)|bulk pric(?:e|ing))\b/i.test(label);
        if (sample && quote) return "sample_and_quote";
        if (sample) return "sample";
        if (quote) return "quote";
        if (/catalog/i.test(label) || (destination && (destination.searchParams.get("type") === "catalog" || (destination.hash.startsWith("#quote?") && new URLSearchParams(destination.hash.slice(7)).get("type") === "catalog")))) return "catalog";
        if (/project|private label|retail program|e-commerce sku|develop a|talk to|product discussion/i.test(label)) return "project";
        if (/contact (?:owen|hsone|our)|discuss/i.test(label)) return "contact";
        return "unknown";
    }
    function originValue(path) {
        if (path.length <= 100) return path;
        // GA4 standard custom parameter values have a 100-character cap.
        const slug = path.split("/").filter(Boolean).pop() || "unknown";
        return slug.length <= 100 ? slug : slug.slice(0,100);
    }
    function send(name, ctx, extra = {}) {
        if (typeof window.gtag !== "function") return;
        // Send only pre-defined event names and non-personal page/intent categories.
        const current = ownCurrentRoute();
        const parameters = {
            send_to: "G-NR7TS96695",
            page_location: location.origin + current,
            inquiry_origin: originValue(ctx.origin),
            inquiry_intent: ctx.intent,
            product_line: ctx.line,
            ...extra
        };
        try { window.gtag("event", name, parameters); } catch (_) {}
    }
    function contextForSupport() {
        const previous = read(INTENT_KEY);
        const ref = referrerRoute();
        // Preserve an immediate CTA source, but do not guess when the
        // support form was opened independently later in the same tab.
        if (previous && (ref === previous.origin || ref === "/support/" || (!ref && Date.now() - previous.at < 15000))) return previous;
        const origin = ref && ref !== "/support/" && ref !== "/support/thanks.html" ? ref : "/support/";
        return { origin, intent: "unknown", line: productLine(origin) };
    }
    function trackClick(event) {
        const target = event.target;
        const link = target && typeof target.closest === "function" ? target.closest("a[href]") : target?.parentElement?.closest("a[href]");
        if (!link) return;
        const raw = link.getAttribute("href") || "";
        let dest;
        try { dest = new URL(raw, location.href); } catch (_) { return; }
        const label = (link.textContent || "").replace(/\s+/g, " ").trim();
        const current = ownCurrentRoute();
        let ctx = current === "/support/" ? contextForSupport() : { origin: current, intent: "unknown", line: productLine(current) };
        const intent = labelIntent(label, dest);
        const cardTitle = link.closest("article.product-card")?.querySelector("h3")?.textContent || "";
        const labelLine = productLine(current, label + " " + cardTitle);
        ctx = { origin: ctx.origin, intent: intent === "unknown" ? ctx.intent : intent, line: labelLine === "other" ? ctx.line : labelLine };
        if (dest.protocol === "mailto:") {
            send("email_click", ctx, { contact_method: "email" });
            return;
        }
        if (dest.hostname === "wa.me" || dest.hostname === "api.whatsapp.com" || dest.hostname === "web.whatsapp.com") {
            send("whatsapp_click", ctx, { contact_method: "whatsapp" });
            return;
        }
        if (dest.origin !== location.origin || route(dest.pathname) !== "/support/" || intent === "unknown") return;
        if (current !== "/support/") write(INTENT_KEY, ctx);
        if (intent === "sample") {
            send("sample_request_click", ctx, { contact_method: "form" });
        } else if (["quote","sample_and_quote","project","contact"].includes(intent)) {
            send("quote_request_click", ctx, { contact_method: "form" });
        }
        // Catalog clicks may preserve attribution for a later form submission;
        // ordinary navigation to the Support page does not count as an inquiry.
    }
    document.addEventListener("click", trackClick, true);

    if (ownCurrentRoute() === "/support/") {
        // Native submit fires only after browser validation. Do not cancel it,
        // change the action, read personal values or send a lead on this step.
        document.addEventListener("submit", function (event) {
            const form = event.target;
            if (!form || form.id !== "quote-form" || event.defaultPrevented) return;
            try {
                if (new URL(form.action).hostname !== "formsubmit.co") return;
            } catch (_) { return; }
            const ctx = contextForSupport();
            write(PENDING_KEY, ctx);
        });
    }
    if (ownCurrentRoute() === "/support/thanks.html") {
        // Passing through the confirmation page after the same tab submitted
        // a valid form is our lead proxy. Consume the record before emitting
        // to prevent refresh/back/direct visits from inflating this count.
        const pending = read(PENDING_KEY);
        clear(PENDING_KEY);
        clear(INTENT_KEY);
        if (pending) send("generate_lead", pending, { contact_method: "form", lead_source: "website_form" });
    }

    // Make the already-published business email clickable in footers and the
    // support contact cards. The public address remains visible without JS.
    function enhanceEmailLinks() {
        const nodes = document.querySelectorAll(ownCurrentRoute() === "/support/" ? "footer p, main .card p" : "footer p");
        nodes.forEach(function (p) {
            const walker = document.createTreeWalker(p, NodeFilter.SHOW_TEXT);
            const matches = [];
            while (walker.nextNode()) {
                const n = walker.currentNode;
                if (!n.parentElement?.closest("a, script, style") && /owen@hisonelink\.com/i.test(n.nodeValue || "")) matches.push(n);
            }
            matches.forEach(function (n) {
                const text = n.nodeValue;
                const match = /owen@hisonelink\.com/i.exec(text);
                if (!match) return;
                const a = document.createElement("a");
                a.href = "mailto:owen@hisonelink.com";
                a.textContent = match[0];
                a.style.cssText = "display:inline;margin:0;color:inherit;text-decoration:underline";
                const frag = document.createDocumentFragment();
                frag.append(document.createTextNode(text.slice(0, match.index)), a, document.createTextNode(text.slice(match.index + match[0].length)));
                n.replaceWith(frag);
            });
        });
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", enhanceEmailLinks, { once: true });
    else enhanceEmailLinks();
})();
