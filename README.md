# javierbarthe.github.io

Minimalist, zero-dependency professional portfolio for **Javier Barthe** — Customer Engineer, Databases & Data Cloud Architect.

## Architecture

- Pure semantic **HTML5**, modern **CSS** (cascade layers, custom properties, `:has()`, `prefers-reduced-motion`, `forced-colors`), and a lightweight vanilla **ES module**.
- **Zero build step and zero third-party packages** (`Gemfile` / `Gemfile.lock` and legacy Jekyll files are archived on the `archive/jekyll-blog` branch).
- Includes `.nojekyll` so GitHub Pages serves the static files directly.

## Local Preview

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Deployment

Served directly by GitHub Pages from the `master` branch root (`/`) with no build pipeline required.
