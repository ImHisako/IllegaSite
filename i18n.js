const siteLanguage = (() => {
    const languages = new Map([
        ["en", "English"],
        ["it", "Italiano"],
        ["fr", "Français"]
    ]);
    const storageKey = "illegalcord-language";
    const translations = typeof siteTranslations === "undefined" ? {} : siteTranslations;
    const normalize = value => value.replace(/\s+/gu, " ").trim();
    const ignored = "script, style, noscript, template, [translate='no'], [data-menu-toggle], [data-installer-file], #catalog-results, #catalog-count";

    let current = "en";
    try {
        const saved = localStorage.getItem(storageKey);
        if (languages.has(saved) && translations[saved]) current = saved;
    } catch {
        // The current page can still change language when storage is disabled.
    }

    const text = (value, fields = {}) => {
        const key = normalize(value);
        const entries = translations[current];
        const message = entries && Object.hasOwn(entries, key) ? entries[key] : key;
        return message.replace(/\{(\w+)\}/g, (original, name) => fields[name] ?? original);
    };

    const nodes = [];
    for (const root of [document.querySelector("title"), document.body]) {
        if (!root) continue;
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        while (walker.nextNode()) {
            const node = walker.currentNode;
            const original = node.nodeValue;
            if (!/\p{L}/u.test(original) || node.parentElement.closest(ignored)) continue;
            nodes.push({ node, original, leading: original.match(/^\s*/u)[0], trailing: original.match(/\s*$/u)[0] });
        }
    }

    const attributes = [];
    for (const element of document.querySelectorAll("[aria-label], [alt], [placeholder], meta[name='description']")) {
        if (element.closest(ignored)) continue;
        for (const name of ["aria-label", "alt", "placeholder", "content"]) {
            const original = element.getAttribute(name);
            if (original) attributes.push({ element, name, original });
        }
    }

    const actions = document.querySelector(".header-actions");
    const navigation = document.getElementById("site-nav");
    if (!actions || !navigation || !translations.it || !translations.fr) return { text, get current() { return current; } };

    const picker = document.createElement("div");
    picker.className = "language-picker";
    const caption = document.createElement("span");
    caption.setAttribute("aria-hidden", "true");
    const select = document.createElement("select");
    select.id = "site-language";
    for (const [locale, name] of languages) {
        const option = new Option(name, locale);
        option.lang = locale;
        select.add(option);
    }
    picker.append(caption, select);

    const smallHeader = window.matchMedia("(max-width: 560px)");
    const placePicker = () => (smallHeader.matches ? navigation : actions).append(picker);
    placePicker();
    smallHeader.addEventListener("change", placePicker);

    const apply = () => {
        document.documentElement.lang = current;
        for (const { node, original, leading, trailing } of nodes) {
            const translated = text(original);
            node.nodeValue = translated === normalize(original) ? original : leading + translated + trailing;
        }
        for (const { element, name, original } of attributes) element.setAttribute(name, text(original));
        select.value = current;
        caption.textContent = text("Language");
        select.setAttribute("aria-label", text("Site language"));
    };

    select.addEventListener("change", () => {
        if (!languages.has(select.value)) return;
        current = select.value;
        try {
            localStorage.setItem(storageKey, current);
        } catch {
            // Language changes still apply until this page is closed.
        }
        apply();
        document.dispatchEvent(new Event("site-language-change"));
    });

    apply();
    return { text, get current() { return current; } };
})();
