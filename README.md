# WeBond MultiChem Website

Production-ready static website for WeBond MultiChem with responsive layout, SEO metadata, and a Squarespace deployment kit.

## Included

- `index.html` full website page
- `assets/css/styles.css` styling
- `assets/js/main.js` interactions and form behavior
- `assets/img/` logo and social preview image
- `manifest.webmanifest`, `robots.txt`, `sitemap.xml`, `404.html`
- `squarespace/` folder with Squarespace setup files

## Local Preview

1. Open a terminal in this folder.
2. Run one of the following:
   - `python -m http.server 8080`
   - `npx serve .`
3. Open `http://localhost:8080`.

## Production Hosting (Static)

This project can be deployed to any static host:

- Cloudflare Pages
- Netlify
- Vercel (static)
- GitHub Pages
- Any cPanel/static hosting

## Contact Handling

The enquiry form has been removed intentionally. The contact section now shows direct business details only (email, WhatsApp, coverage).

If you want form capture in the future, add a form back in `index.html` and wire submit logic in `assets/js/main.js`.

## Editing Verticals

The `Products` section uses editable `<details>` dropdown blocks for each vertical.

- Main site: update dropdown blocks in `index.html`
- Squarespace version: update dropdown blocks in `squarespace/page-content.html`

To add a new vertical, duplicate one existing dropdown block and edit title, tags, and description.

## Squarespace Deployment

Use instructions in `squarespace/README.md`.
