const header = document.querySelector("[data-header]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const syncMenuLabel = () => {
    const label = header?.classList.contains("menu-open") ? "Close navigation" : "Open navigation";
    menuToggle?.setAttribute("aria-label", siteLanguage.text(label));
};

const closeMenu = () => {
    header?.classList.remove("menu-open");
    menuToggle?.setAttribute("aria-expanded", "false");
    syncMenuLabel();
};

syncMenuLabel();
document.addEventListener("site-language-change", syncMenuLabel);

menuToggle?.addEventListener("click", () => {
    const isOpen = header?.classList.toggle("menu-open") ?? false;
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    syncMenuLabel();
    if (isOpen) header?.querySelector(".nav-links a")?.focus();
    else menuToggle.focus();
});

document.querySelectorAll(".nav-links a, a[href$='#download']").forEach(link => {
    link.addEventListener("click", closeMenu);
});

document.addEventListener("pointerdown", event => {
    if (header?.classList.contains("menu-open") && !header.contains(event.target)) closeMenu();
});

window.addEventListener("resize", () => {
    if (window.innerWidth > 1120) closeMenu();
});

const syncHeader = () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 18);
};

syncHeader();
window.addEventListener("scroll", syncHeader, { passive: true });

document.querySelectorAll(".faq-list details").forEach(item => {
    item.addEventListener("toggle", () => {
        if (!item.open) return;

        document.querySelectorAll(".faq-list details").forEach(other => {
            if (other !== item) other.removeAttribute("open");
        });
    });
});

const downloadTabs = document.querySelector("[data-download-tabs]");
if (downloadTabs) {
    const tabs = [...downloadTabs.querySelectorAll("[role='tab']")];
    const panels = tabs.map(tab => document.getElementById(tab.getAttribute("aria-controls")));
    const platform = (navigator.userAgentData?.platform || navigator.platform).toLowerCase();
    const isMobileOrChromeOS = navigator.userAgentData?.mobile
        || /Android|iPhone|iPad|iPod|CrOS/i.test(navigator.userAgent);
    const platformPatterns = { windows: /^win/, linux: /^linux/ };
    const detectedTab = isMobileOrChromeOS
        ? undefined
        : tabs.find(tab => platformPatterns[tab.dataset.platform].test(platform));

    const selectTab = selectedTab => {
        tabs.forEach((tab, index) => {
            const isSelected = tab === selectedTab;
            tab.setAttribute("aria-selected", String(isSelected));
            tab.tabIndex = isSelected ? 0 : -1;
            panels[index].hidden = !isSelected;
        });
    };

    tabs.forEach((tab, index) => {
        const panel = panels[index];
        panel.setAttribute("role", "tabpanel");
        panel.setAttribute("aria-labelledby", tab.id);
        panel.tabIndex = 0;
        tab.addEventListener("click", () => selectTab(tab));
    });

    downloadTabs.addEventListener("keydown", event => {
        const currentIndex = tabs.indexOf(event.target);
        if (currentIndex === -1) return;

        let nextIndex;
        switch (event.key) {
            case "ArrowLeft":
                nextIndex = (currentIndex + tabs.length - 1) % tabs.length;
                break;
            case "ArrowRight":
                nextIndex = (currentIndex + 1) % tabs.length;
                break;
            case "Home":
                nextIndex = 0;
                break;
            case "End":
                nextIndex = tabs.length - 1;
                break;
            default:
                return;
        }

        event.preventDefault();
        selectTab(tabs[nextIndex]);
        tabs[nextIndex].focus();
    });

    if (detectedTab) {
        const badge = document.createElement("span");
        badge.className = "download-detected";
        const syncBadge = () => { badge.textContent = siteLanguage.text("Detected"); };
        syncBadge();
        document.addEventListener("site-language-change", syncBadge);
        detectedTab.append(badge);
    }

    selectTab(detectedTab ?? tabs[0]);
    downloadTabs.hidden = false;
}

const installerLinks = document.querySelectorAll("[data-installer]");
const installerNames = {
    x64: [/^(?:Illegalotl|Equilotl)[-_](?:x64|amd64)\.exe$/i, /^Illegalotl\.exe$/i, /^Equilotl\.exe$/i],
    arm64: [/^Illegalotl[-_]arm64\.exe$/i, /^Equilotl[-_]arm64\.exe$/i]
};

const updateInstallerLinks = async () => {
    const response = await fetch("https://api.github.com/repos/ImHisako/IllegalcordInstaller/releases/latest", {
        headers: { Accept: "application/vnd.github+json" }
    });
    if (!response.ok) return;

    const { assets, tag_name: version } = await response.json();
    if (!Array.isArray(assets) || !version) return;

    installerLinks.forEach(link => {
        for (const pattern of installerNames[link.dataset.installer]) {
            const asset = assets.find(item => pattern.test(item.name) && item.browser_download_url);
            if (!asset) continue;

            link.href = asset.browser_download_url;
            link.querySelector("[data-installer-file]").textContent = `${asset.name} · ${version}`;
            break;
        }
    });
};

if (installerLinks.length) {
    updateInstallerLinks().catch(() => {
        // The HTML links point to a published release when GitHub's API is unavailable.
    });
}

window.addEventListener("keydown", event => {
    if (event.key === "Escape" && header?.classList.contains("menu-open")) {
        closeMenu();
        menuToggle?.focus();
    }
});

const canAnimateCursor =
    window.matchMedia("(prefers-reduced-motion: no-preference)").matches
    && window.matchMedia("(pointer: fine)").matches;

let lastStarAt = 0;
let activeStars = 0;
const starColors = ["#c7ff41", "#e9f9bd", "#f4f5ef"];

const createCursorStar = event => {
    if (!canAnimateCursor || event.pointerType === "touch") return;

    const now = performance.now();
    if (now - lastStarAt < 75 || activeStars > 24) return;
    lastStarAt = now;
    activeStars++;

    const star = document.createElement("span");
    const size = Math.round(7 + Math.random() * 7);
    const drift = Math.round((Math.random() - 0.5) * 44);
    const fall = Math.round(28 + Math.random() * 54);
    const color = starColors[Math.floor(Math.random() * starColors.length)];

    star.className = "cursor-star";
    star.style.setProperty("--star-x", `${event.clientX}px`);
    star.style.setProperty("--star-y", `${event.clientY}px`);
    star.style.setProperty("--star-size", `${size}px`);
    star.style.setProperty("--star-drift", `${drift}px`);
    star.style.setProperty("--star-fall", `${fall}px`);
    star.style.setProperty("--star-rot", `${Math.round(Math.random() * 180)}deg`);
    star.style.setProperty("--star-color", color);

    document.body.append(star);

    star.addEventListener("animationend", () => {
        star.remove();
        activeStars = Math.max(0, activeStars - 1);
    }, { once: true });
};

window.addEventListener("pointermove", createCursorStar, { passive: true });
