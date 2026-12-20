let context = { jsonEditor: null, htmlEditor: null, previewFrame: null };

const setContext = (nextContext) => {
    context = nextContext;
};

const MENU_ITEMS = [
    { label: "Home", href: "#home" },
    { label: "Ledgers", href: "#ledgers" },
    { label: "Stock Items", href: "#stock" },
    { label: "Reports", href: "#reports" }
];

const buildCollapsibleMenuSpec = (brand = "KeshavSoft", items = MENU_ITEMS) => ({
    tagName: "nav",
    classList: ["navbar", "navbar-expand-lg", "navbar-dark", "bg-dark", "rounded", "mb-3"],
    children: [
        {
            tagName: "div",
            classList: ["container-fluid"],
            children: [
                { tagName: "a", attributes: { class: "navbar-brand", href: "#" }, textContent: brand },
                {
                    tagName: "button",
                    attributes: {
                        class: "navbar-toggler",
                        type: "button",
                        "data-bs-toggle": "collapse",
                        "data-bs-target": "#navbarMenuV5",
                        "aria-controls": "navbarMenuV5",
                        "aria-expanded": "false",
                        "aria-label": "Toggle navigation"
                    },
                    children: [{ tagName: "span", classList: ["navbar-toggler-icon"] }]
                },
                {
                    tagName: "div",
                    attributes: { class: "collapse navbar-collapse", id: "navbarMenuV5" },
                    children: [
                        {
                            tagName: "ul",
                            classList: ["navbar-nav", "me-auto", "mb-2", "mb-lg-0"],
                            children: items.map((item) => ({
                                tagName: "li",
                                classList: ["nav-item"],
                                children: [
                                    { tagName: "a", attributes: { class: "nav-link", href: item.href }, textContent: item.label }
                                ]
                            }))
                        }
                    ]
                }
            ]
        }
    ]
});

const convertAction = () => {
    const jsonStatusEl = document.getElementById("jsonStatusId");
    const htmlStatusEl = document.getElementById("htmlStatusId");
    const previewStatusEl = document.getElementById("previewStatusId");

    try {
        const parsed = JSON.parse(context.jsonEditor.getValue());
        const html = `<!doctype html>\n${window.ks.jsonToHtml.returnString(parsed)}\n`;
        context.htmlEditor.setValue(html);
        if (context.previewFrame) {
            context.previewFrame.srcdoc = html;
        }
        if (jsonStatusEl) jsonStatusEl.textContent = "Valid JSON";
        if (htmlStatusEl) htmlStatusEl.textContent = `${html.split("\n").length} lines`;
        if (previewStatusEl) previewStatusEl.textContent = "Rendered";
    } catch (err) {
        if (jsonStatusEl) jsonStatusEl.textContent = err.message;
    }
};

const injectMenuAction = () => {
    const jsonStatusEl = document.getElementById("jsonStatusId");
    try {
        const docSpec = JSON.parse(context.jsonEditor.getValue());
        const menuHtml = window.ks.jsonToHtml.returnString(buildCollapsibleMenuSpec());
        const body = (docSpec.children || []).find((c) => c.tagName?.toLowerCase() === "body");
        if (body && Array.isArray(body.children)) {
            const header = body.children.find((c) => c.tagName?.toLowerCase() === "header");
            if (header) {
                header.rawHtml = menuHtml;
            } else {
                body.children.unshift({ tagName: "header", rawHtml: menuHtml });
            }
        }
        context.jsonEditor.setValue(JSON.stringify(docSpec, null, 2));
        convertAction();
        if (jsonStatusEl) jsonStatusEl.textContent = "Injected menu-v5 into rawHtml";
    } catch (err) {
        if (jsonStatusEl) jsonStatusEl.textContent = err.message;
    }
};

const copyAction = async () => {
    const htmlStatusEl = document.getElementById("htmlStatusId");
    try {
        await navigator.clipboard.writeText(context.htmlEditor.getValue());
        if (htmlStatusEl) htmlStatusEl.textContent = "Copied!";
    } catch {
        if (htmlStatusEl) htmlStatusEl.textContent = "Copy failed";
    }
};

export default {
    setContext,
    convertAction,
    injectMenuAction,
    copyAction
};
