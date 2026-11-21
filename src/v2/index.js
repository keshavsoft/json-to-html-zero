import meta from "./meta.js";
import registerGlobal from "./registerGlobal.js";
import specToHtml from "./compiler/specToHtml.js";

export const returnString = (inSpec, inIndent = 0) => {
    if (inSpec && typeof inSpec === "object" && inSpec.inSpec !== undefined) {
        return specToHtml(inSpec);
    }
    return specToHtml({ inSpec, inIndent });
};

registerGlobal(returnString);

export { meta, specToHtml };
export const jsonToHtml = returnString;
export default returnString;
