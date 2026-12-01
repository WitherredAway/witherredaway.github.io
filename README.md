# witherredaway.github.io

Source for [witherredaway.github.io](https://witherredaway.github.io), my developer site: Android and Wear OS apps, Pokétwo work and other projects.

Plain HTML, CSS and JavaScript served by GitHub Pages, with no build step. Preview locally with:

```sh
python3 -m http.server
```

## Layout

- `index.html`, `style.css`: homepage
- `assets/stats.js`: refreshes app stars, downloads and latest version from the GitHub API (the HTML keeps fallback values)
- `tools/`: Pokétwo helper tools
- `404.html`, `favicon.svg`

App pages, such as privacy policies, go in `/<app>/`, for example `/cameraremote/privacy/`.
