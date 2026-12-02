# Hidden Taste of India (HTI)

Website for Hidden Taste of India, an online-only seller of spices, condiments and plant-based sweeteners.

Static site: open `index.html` in a browser or host the folder on any static host.

- `index.html` holds all pages (Home and Our story) and styles/scripts
- `img/` product photos; `logo.png` and `mark.png` brand images
- Placeholders still to fill: prices and pack sizes, checkout, Directors' messages, recipes, social links

## Realistic 3D shop, language toggle, search and WhatsApp

- `shop3d.js` and `vendor/three/` hold the WebGL (three.js) spice shop. It loads only when the visitor reaches the "Walk through the HTI spice market" section. If WebGL is unavailable it falls back to the classic CSS 3D scene, and visitors can switch between the two with the "Realistic 3D / Classic" buttons.
- To go back to the version before the realistic shop: branch `backup-before-real-3d`. To remove only the realistic shop, delete `shop3d.js`/`vendor/three/` and the "Realistic 3D" button; the classic scene keeps working.
- `lang-hi.js` is the English to Hindi dictionary used by the language toggle (keys are the exact English strings). New text needs an entry there.
- The WhatsApp button uses +91 99362 23360 (see `#waBtn` in `index.html`).
