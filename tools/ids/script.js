setupExtractor({
    pattern: /^`?\s*(\d+)`?\b/gm,
    formatCopy: (id) => {
        const prefix = $("prefix").value;
        return prefix ? `${prefix} ${id}` : id;
    },
});
