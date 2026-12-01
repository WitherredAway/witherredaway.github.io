// Shared helpers for the Pokétwo tools.
const $ = (id) => document.getElementById(id);

const syncCopyButtons = () => {
    const empty = $("output").value.length === 0;
    document.querySelectorAll(".copy").forEach((button) => (button.disabled = empty));
};

const copyText = (text) => navigator.clipboard.writeText(text);

// Wires an "extract items from embeds" tool: Extract, Copy all and Copy first one.
const setupExtractor = ({ pattern, formatCopy = (item) => item }) => {
    const output = $("output");
    const title = $("output-title");
    const separator = "  ";

    const show = (items) => {
        title.innerHTML = `<strong>Output (${items.length})</strong>`;
        output.value = items.join(separator);
        syncCopyButtons();
    };

    $("btn-form").addEventListener("click", () => {
        const items = [...$("input").value.matchAll(pattern)].map((match) => match[1]);
        if (items.length) {
            show(items);
        } else {
            output.value = "Improper input provided";
            syncCopyButtons();
        }
    });

    $("btn-copy").addEventListener("click", () => copyText(output.value));

    $("btn-copy-ind").addEventListener("click", () => {
        const [first, ...rest] = output.value.split(separator);
        copyText(formatCopy(first));
        show(rest.filter(Boolean));
    });
};
