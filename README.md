# Resume Site

A simple, fast personal resume website. No build tools, no framework — just HTML/CSS/JS that reads your resume content from a data file.

## How to edit your resume

Open [`data/resume.json`](data/resume.json) and edit the fields — name, title, contact info, summary, experience, education, skills, projects. Save the file, refresh the page in your browser, and your changes appear immediately. No code changes needed.

## How to preview it locally

This project has no dependencies, but browsers block a page from `fetch()`-ing a local JSON file when opened directly (`file://`), so it needs to be served over `http://`.

**Option A — if you have Node or Python installed:**
```bash
npx serve .
# or
python -m http.server 8080
```

**Option B — no installs needed (Windows/PowerShell):**
```bash
powershell -ExecutionPolicy Bypass -File serve.ps1
```
Then open http://localhost:8080 in your browser.

## How to deploy it for free

Any static hosting works since this is plain HTML/CSS/JS:

- **GitHub Pages**: push this folder to a GitHub repo, enable Pages in repo settings, pointing at the root.
- **Netlify / Vercel**: drag-and-drop this folder onto their dashboard, or connect the repo — no build command needed.

## Exporting a PDF

Click the "Print / Save as PDF" button on the page (or use your browser's print dialog) — the layout has print-friendly styling built in.

## File structure

```
resume-site/
├── index.html        page shell
├── css/style.css      styling
├── js/app.js          reads resume.json and renders the page
├── data/resume.json   YOUR CONTENT — edit this file
└── serve.ps1          local dev server (no installs needed)
```
