import MonacoEditor from "../monaco/MonacoEditor.js";
import addListeners from "./addListeners/index.js";
import actions from "./addListeners/actions.js";

const SAMPLE_SPEC = {
    tagName: "div",
    classList: ["card", "shadow-sm"],
    children: [
        {
            tagName: "div",
            classList: ["card-body"],
            children: [
                { tagName: "h2", classList: ["h5", "card-title"], textContent: "json-to-html-zero Live Render" },
                { tagName: "p", classList: ["card-text", "text-muted"], textContent: "Compiled as a static HTML5 string first, then rendered inside an isolated iframe." },
                {
                    tagName: "table",
                    classList: ["table", "table-sm", "table-bordered", "mb-0"],
                    children: [
                        {
                            tagName: "thead",
                            children: [
                                {
                                    tagName: "tr",
                                    children: [
                                        { tagName: "th", textContent: "Feature" },
                                        { tagName: "th", textContent: "Status" }
                                    ]
                                }
                            ]
                        },
                        {
                            tagName: "tbody",
                            children: [
                                {
                                    tagName: "tr",
                                    children: [
                                        { tagName: "td", textContent: "Zero DOM compilation" },
                                        { tagName: "td", textContent: "Active" }
                                    ]
                                }
                            ]
                        }
                    ]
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
        value: JSON.stringify(SAMPLE_SPEC, null, 2)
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
