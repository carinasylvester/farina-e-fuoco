# Farina e Fuoco

A fictional family pizzeria in Brooklyn. A single-page React and TypeScript site with a static menu, original generated food and documentary-style imagery, SVG illustrations and a simulated checkout.

## Run locally

Use Node 22.12 or newer and npm. In the extracted project directory run

```sh
npm ci
npm run dev
```

Follow the local URL printed by Vite. To lint, type-check, build and inspect the production bundle run

```sh
npm run lint
npm run build
npm run preview
```

The build emits a static site in `dist/`. Serve it over HTTP. Vite uses a relative base so repository subpaths work.

## GitHub Pages

Push the extracted project to the root of a GitHub repository on the main branch. Include the hidden .github directory. In Settings → Pages choose GitHub Actions for the deployment source. Run “Deploy Farina e Fuoco” from Actions or push to main. The workflow installs dependencies, checks the project, builds the site, resolves the social preview image against the Pages URL and publishes dist. Use the deployment URL in the Actions summary. No application secrets or backend are needed.

## Content and privacy

Edit dishes in src/data.ts and hours, copy and checkout estimates in src/main.tsx. The first eight pies appear by default. The expanded menu includes seven additional recipes. The drawer offers 12-inch and 16-inch pies. The larger size adds $6. Demo totals use an illustrative 8.875% tax on food and an optional $5 delivery fee.

The address, family, contact details and restaurant are fictional. Directions lead to the nearby Bedford Avenue subway station. Do not enter real information. Checkout requires sample details for validation only. No form data is submitted or stored. Only cart item numbers, quantities and size choices persist in localStorage. Confirmation clears the cart.

Photography was generated for this concept. Anton, Lobster and DM Sans are bundled locally through Fontsource under the SIL Open Font License. Font licenses are in public/licenses. Interface icons are from Lucide.

## Smoke test

Use the header and footer links at desktop and phone widths. Expand Pizza, focus or tap a row and check the photograph and description. Add a pie, switch sizes, change quantities and refresh. Reopen the bag, switch to delivery, confirm blank fields prevent checkout and use fictional details to finish. Repeat with pickup. Confirm an empty bag after checkout and Escape dismissal of the drawer.
