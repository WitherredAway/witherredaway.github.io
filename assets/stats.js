// Refreshes app stats from the GitHub API; the HTML keeps fallback values if this fails.
const API = "https://api.github.com/repos/";

const setStat = (card, name, value) => {
    const el = card.querySelector(`[data-stat="${name}"]`);
    if (el && value !== undefined && value !== null) el.textContent = value;
};

const loadStats = async (card) => {
    const repo = card.dataset.repo;
    try {
        const [info, releases] = await Promise.all([
            fetch(API + repo).then((r) => (r.ok ? r.json() : null)),
            fetch(`${API}${repo}/releases?per_page=100`).then((r) => (r.ok ? r.json() : null)),
        ]);
        if (info) setStat(card, "stars", info.stargazers_count.toLocaleString("en"));
        if (Array.isArray(releases) && releases.length) {
            const downloads = releases
                .flatMap((release) => release.assets)
                .reduce((sum, asset) => sum + asset.download_count, 0);
            const latest = releases.find((release) => !release.prerelease && !release.draft);
            setStat(card, "downloads", downloads.toLocaleString("en"));
            if (latest) setStat(card, "version", latest.tag_name);
        }
    } catch (_) {
        // Offline or rate-limited: keep the fallback numbers.
    }
};

document.querySelectorAll("[data-repo]").forEach(loadStats);
document.getElementById("year").textContent = new Date().getFullYear();
