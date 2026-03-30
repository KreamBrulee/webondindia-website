# Squarespace Deployment Guide

This folder contains a quick path to run the website design inside Squarespace 7.1.

## Files in this folder

- `page-content.html`: Main HTML to paste in a Code Block
- `custom-css.css`: CSS to paste into Design -> Custom CSS
- `footer-code-injection.js`: JS to paste into Settings -> Advanced -> Code Injection -> Footer

## Recommended Squarespace Setup

1. Create a new blank page named `Home`.
2. Add a single `Code` block to that page.
3. Paste content from `page-content.html` into that block.
4. Go to `Design -> Custom CSS` and paste `custom-css.css`.
5. Go to `Settings -> Advanced -> Code Injection -> Footer` and paste `footer-code-injection.js`.
6. In `Pages`, set `Home` as the homepage.
7. In `Design -> Site Styles`, disable default header/footer if needed to avoid duplicate navigation.

## Important Notes

- Replace all `https://www.webondindia.com` links with your final connected domain if different.
- Squarespace may sanitize scripts in page blocks, so use Footer Code Injection for JavaScript.
- The form in this version uses `mailto`. For lead capture in Squarespace CRM, replace this form with a native Squarespace Form Block.

## Optional: Use Native Squarespace Form

If you prefer native form submissions:

1. Delete the custom form area from `page-content.html`.
2. Insert a Squarespace Form Block where that section is.
3. Keep the same labels and fields.
4. Set notification email to `info@webondindia.com`.
