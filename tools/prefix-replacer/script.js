const PLACEHOLDER_TEXT = (prefix) => `• \`${prefix}start\` to start
• \`${prefix}pick\` to pick a starter
• \`${prefix}catch\` to catch a pokemon`;

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const prefixFrom = $("prefix-from");
const prefixTo = $("prefix-to");

prefixFrom.addEventListener("change", () => ($("input").placeholder = PLACEHOLDER_TEXT(prefixFrom.value)));
prefixTo.addEventListener("change", () => ($("output").placeholder = PLACEHOLDER_TEXT(prefixTo.value)));

$("btn-form").addEventListener("click", () => {
    const from = prefixFrom.value;
    // A trailing space in the old prefix is optional, so "p! start" and "p!start" both match.
    const pattern = new RegExp(`([^\\p{L}\\p{N}_]|^)${escapeRegex(from)}${from.endsWith(" ") ? "?" : ""}`, "gu");
    $("output").value = $("input").value.replace(pattern, (_, before) => before + prefixTo.value);
    syncCopyButtons();
});

$("btn-copy").addEventListener("click", () => copyText($("output").value));
