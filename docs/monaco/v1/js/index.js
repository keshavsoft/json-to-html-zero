import MonacoEditor from "../monaco/MonacoEditor.js";
import addListeners from "./addListeners/index.js";
import actions from "./addListeners/actions.js";

const SAMPLE_SPEC = {
    tagName: "section",
    classList: ["card", "shadow-sm", "p-3"],
    children: [
        { tagName: "h2", classList: ["h5", "mb-2"], textContent: "json-to-html-zero" },
        { tagName: "p", textContent: "Pure JSON specification compiled into a static HTML5 string with zero DOM." },
        {
            tagName: "button",
            attributes: { type: "button", class: "btn btn-success", disabled: true },
            textContent: "Disabled Boolean Attr Demo"
        }
    ]
};

async function startFunc() {
    const jsonEditor = new MonacoEditor({
        elementId: "jsonEditorId",
        language: "json",
        value: JSON.stringify(SAMPLE_SPEC, null, 2)
    });

    const htmlEditor = new MonacoEditor({
        elementId: "htmlEditorId",
        language: "html",
        value: window.ks.jsonToHtml.returnString(SAMPLE_SPEC),
        options: { readOnly: true }
    });

    await Promise.all([jsonEditor.initialize(), htmlEditor.initialize()]);
    addListeners({ jsonEditor, htmlEditor });
    actions.convertAction();
}

startFunc();
