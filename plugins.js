const initPluginCatalog = () => {
    const form = document.getElementById("catalog-filter-form");
    const summary = document.querySelector(".catalog-summary");
    const count = document.getElementById("catalog-count");
    const emptyMessage = document.getElementById("catalog-empty");
    const results = document.getElementById("catalog-results");
    const groupTemplate = document.getElementById("catalog-group-template");
    const pluginTemplate = document.getElementById("catalog-plugin-template");

    if (typeof pluginCatalog === "undefined") {
        const syncError = () => {
            emptyMessage.textContent = siteLanguage.text("The catalog could not load. Reload the page to try again.");
        };
        syncError();
        document.addEventListener("site-language-change", syncError);
        emptyMessage.hidden = false;
        return;
    }

    const query = form.elements.namedItem("query");
    const authorFilter = form.elements.namedItem("author");
    const authorOptions = document.getElementById("plugin-author-options");
    const collectionButtons = [...form.querySelectorAll("[data-collection]")];
    const resetButton = summary.querySelector(".catalog-reset");
    const collator = new Intl.Collator("en", { sensitivity: "base" });
    const normalize = value => value.normalize("NFKD").replace(/[\p{Diacritic}@]/gu, "").replace(/’/g, "'").toLowerCase();
    const sourceBase = `https://github.com/ImHisako/Illegalcord/blob/${pluginCatalog.revision}/src`;
    const authors = new Set();
    const fragment = document.createDocumentFragment();
    let activeCollection = "";

    const groups = pluginCatalog.collections.map(collection => {
        const group = groupTemplate.content.firstElementChild.cloneNode(true);
        const heading = group.querySelector("h2");
        heading.id = `catalog-${collection.id}`;
        heading.textContent = collection.name;
        group.setAttribute("aria-labelledby", heading.id);
        group.querySelector("code").textContent = `src/${collection.directory}`;
        const list = group.querySelector(".catalog-plugin-list");

        const entries = collection.entries.map(plugin => {
            const row = pluginTemplate.content.firstElementChild.cloneNode(true);
            row.querySelector("h3").textContent = plugin.name;
            const description = row.querySelector("p");
            const policies = row.querySelector(".catalog-plugin-policies");
            const policyLinks = plugin.showPolicies
                ? Array.from(policies.querySelectorAll("a"), link => ({ link, label: link.textContent }))
                : [];
            if (plugin.showPolicies) policies.hidden = false;
            else policies.remove();

            const credits = row.querySelector(".catalog-authors");
            const authorButtons = [];
            for (const author of plugin.authors) {
                authors.add(author);
                const credit = document.createElement("li");
                const button = document.createElement("button");
                button.type = "button";
                button.dataset.author = author;
                button.textContent = author;
                authorButtons.push({ button, author });
                credit.append(button);
                credits.append(credit);
            }

            const source = row.querySelector(".catalog-source");
            if (plugin.source) {
                const path = plugin.source.split("/").map(encodeURIComponent).join("/");
                source.href = `${sourceBase}/${collection.directory}/${path}`;
            } else {
                source.remove();
                row.querySelector(".catalog-source-note").hidden = false;
            }
            list.append(row);

            const entry = { row, searchText: "", authors: plugin.authors.map(normalize) };
            entry.localize = () => {
                const localized = typeof pluginTranslations === "undefined" ? undefined : pluginTranslations[siteLanguage.current]?.[plugin.name];
                description.textContent = localized ?? plugin.description;
                entry.searchText = normalize([plugin.name, plugin.description, description.textContent, ...plugin.authors].join(" "));
                for (const { link, label } of policyLinks) link.textContent = siteLanguage.text(label);
                credits.setAttribute("aria-label", siteLanguage.text("Authors"));
                for (const { button, author } of authorButtons) {
                    button.setAttribute("aria-label", siteLanguage.text("Filter by author {author}", { author }));
                }
                if (plugin.source) {
                    source.querySelector(".catalog-source-label").textContent = siteLanguage.text("View source");
                    source.setAttribute("aria-label", siteLanguage.text("View {name} source on GitHub (opens in a new tab)", { name: plugin.name }));
                } else {
                    row.querySelector(".catalog-source-note").textContent = siteLanguage.text("Overview only");
                }
            };
            return entry;
        });

        fragment.append(group);
        return { id: collection.id, group, entries };
    });

    for (const author of [...authors].sort(collator.compare)) {
        authorOptions.append(new Option(author, author));
    }
    const normalizedAuthors = new Set([...authors].map(normalize));
    results.append(fragment);

    const updateResults = () => {
        const terms = normalize(query.value).trim().split(/\s+/).filter(Boolean);
        const author = normalize(authorFilter.value).trim();
        const exactAuthor = normalizedAuthors.has(author);
        const total = groups.reduce((matches, { id, group, entries }) => {
            let groupMatches = 0;
            const collectionMatches = !activeCollection || activeCollection === id;
            for (const entry of entries) {
                const isVisible = collectionMatches
                    && (!author || entry.authors.some(name => exactAuthor ? name === author : name.includes(author)))
                    && terms.every(term => entry.searchText.includes(term));
                entry.row.hidden = !isVisible;
                if (isVisible) groupMatches++;
            }
            group.hidden = groupMatches === 0;
            return matches + groupMatches;
        }, 0);

        for (const button of collectionButtons) {
            button.setAttribute("aria-pressed", String(button.dataset.collection === activeCollection));
        }
        count.textContent = siteLanguage.text(total === 1 ? "{count} plugin" : "{count} plugins", { count: total });
        resetButton.hidden = !activeCollection && !author && terms.length === 0;
        emptyMessage.hidden = total !== 0;
    };

    form.addEventListener("submit", event => event.preventDefault());
    form.addEventListener("reset", event => {
        event.preventDefault();
        activeCollection = "";
        query.value = "";
        authorFilter.value = "";
        updateResults();
        query.focus();
    });
    query.addEventListener("input", updateResults);
    authorFilter.addEventListener("input", updateResults);
    for (const button of collectionButtons) {
        button.addEventListener("click", () => {
            activeCollection = button.dataset.collection;
            updateResults();
        });
    }
    results.addEventListener("click", event => {
        const credit = event.target.closest("[data-author]");
        if (!credit) return;
        authorFilter.value = credit.dataset.author;
        updateResults();
    });

    const localize = () => {
        for (const { entries } of groups) {
            for (const entry of entries) entry.localize();
        }
        updateResults();
    };
    document.addEventListener("site-language-change", localize);
    form.hidden = false;
    summary.hidden = false;
    localize();
};

initPluginCatalog();
