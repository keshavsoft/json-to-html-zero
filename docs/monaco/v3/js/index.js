import MonacoEditor from "../monaco/MonacoEditor.js";
import addListeners from "./addListeners/index.js";
import actions from "./addListeners/actions.js";

const BOILERPLATE_SPEC = {
    tagName: "html",
    attributes: { lang: "en" },
    children: [
        {
            tagName: "head",
            children: [
                { tagName: "meta", attributes: { charset: "utf-8" } },
                { tagName: "meta", attributes: { name: "viewport", content: "width=device-width, initial-scale=1" } },
                { tagName: "title", textContent: "json-to-html-zero · Boilerplate + Menu" },
                {
                    tagName: "link",
                    attributes: {
                        href: "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css",
                        rel: "stylesheet"
                    }
                },
                {
                    tagName: "link",
                    attributes: {
                        href: "https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css",
                        rel: "stylesheet"
                    }
                }
            ]
        },
        {
            tagName: "body",
            classList: ["bg-light", "p-4"],
            children: [
                { tagName: "header", rawHtml: "" },
                { tagName: "h1", classList: ["display-6"], textContent: "Heading 1 — Full HTML5 Document" },
                { tagName: "h2", classList: ["h4", "text-muted"], textContent: "Heading 2 — Click '+ Inject Collapsible Menu (v5)' above" },
                {
                    tagName: "script",
                    attributes: {
                        src: "https://cdn.jsdelivr.net/npm/@popperjs/core@2.11.8/dist/umd/popper.min.js"
                    }
                },
                {
                    tagName: "script",
                    attributes: {
                        src: "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.min.js"
                    }
                }
            ]
        }
    ]
};

async function startFunc() {
    const previewFrame = document.getElementById("previewFrameId");

    const jsonEditor = new MonacoEditor({
        elementId: "jsonEditorId",
        language: "json",
        value: JSON.stringify(BOILERPLATE_SPEC, null, 2)
    });

    const htmlEditor = new MonacoEditor({
        elementId: "htmlEditorId",
        language: "html",
        value: "",
        options: { readOnly: true }
    });

    await Promise.all([jsonEditor.initialize(), htmlEditor.initialize()]);
    addListeners({ jsonEditor, htmlEditor, previewFrame });
    actions.convertAction();
}

startFunc();
