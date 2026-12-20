let context = { jsonEditor: null, htmlEditor: null, previewFrame: null };

const setContext = (nextContext) => {
    context = nextContext;
};

const wrapForPreview = (fragmentHtml) => {
    if (/^\s*<!doctype|^\s*<html/i.test(fragmentHtml)) {
        return fragmentHtml;
    }
    return `<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body class="p-3 bg-light">
${fragmentHtml}
</body>
</html>`;
};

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
