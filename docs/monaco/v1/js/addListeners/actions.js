let context = { jsonEditor: null, htmlEditor: null };

const setContext = (nextContext) => {
    context = nextContext;
};

const convertAction = () => {
    const jsonStatusEl = document.getElementById("jsonStatusId");
    const htmlStatusEl = document.getElementById("htmlStatusId");

    try {
        const parsed = JSON.parse(context.jsonEditor.getValue());
        const html = window.ks.jsonToHtml.returnString(parsed);
        context.htmlEditor.setValue(html);
        if (jsonStatusEl) jsonStatusEl.textContent = "Valid JSON";
        if (htmlStatusEl) htmlStatusEl.textContent = `${html.split("\n").length} lines`;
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
    copyAction
};
