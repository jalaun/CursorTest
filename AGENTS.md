# AGENTS.md

## Cursor Cloud specific instructions

### Overview

This is a static HTML/CSS/JS web project ("Cursor Power Demo"). There are no build steps, no package manager, and no external dependencies. The application consists of `index.html`, `styles.css`, and `script.js`.

### Running the development server

Serve the project root with any static file server. The simplest option:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in a browser.

### Linting / Testing / Building

- **No linter** is configured. For basic HTML validation, use an online validator or install `htmlhint` globally (`npm install -g htmlhint`).
- **No automated tests** exist. Validate changes by opening the page in a browser and interacting with the workflow cards.
- **No build step** is required — files are served as-is.

### Notes

- The application files (`index.html`, `styles.css`, `script.js`) currently live on the `cursor/visual-demo-c9df` branch, not `main`.
- The project uses vanilla JS with no frameworks or transpilation.
- Port 8000 is the conventional dev port for this project.
