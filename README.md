# Shopify Project with Vite and TailwindCSS

This project features a build setup using Vite and TailwindCSS for a Shopify store.

## Build Features

- Vite is used for fast development and frontend bundling.
- TailwindCSS is configured for styling the project.
- The following files are generated in the `assets` folder:
  - `main.bundle.js` — main JavaScript bundle.
  - `main.bundle.css` — main CSS bundle with Tailwind styles.

## Shopify Integration

- The files `main.bundle.js` and `main.bundle.css` are included in the `layout/theme.liquid` template for new functionality and display.

## Base Theme

- The default Shopify theme **Horizon** was used for development.

## Template Modifications

To ensure correct rendering of product cards and the product page, the following templates were modified:

- `snippets/product-card.liquid` — product card snippet.
- `blocks/_product-media-gallery.liquid` — product media gallery block.
