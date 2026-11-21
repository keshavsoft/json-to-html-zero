import meta from "./meta.js";

/**
 * registerGlobal (v2) - Registers jsonToHtml onto globalThis.
 */
export const registerGlobal = (inArgs) => {
    const localArgs = inArgs;
    const localFuncDefinition = typeof localArgs === "function" ? localArgs : localArgs?.inFuncDefinition;

    if (typeof globalThis === "undefined" || !localFuncDefinition) return;

    const api = {
        meta,
        jsonToHtml: localFuncDefinition,
        returnString: localFuncDefinition
    };

    globalThis.ks ??= {};
    globalThis.ks.jsonToHtml = api;
};

export default registerGlobal;
