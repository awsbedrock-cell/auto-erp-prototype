# Auto ERP prototype

Open **dist/index.html** directly in a browser. All application scripts, styles and mock data are bundled into that file. Reloading restores the demo records.

## Development

Use Node.js 22 or newer. Run `npm ci`, then `npm run dev` to build and serve the site locally. After editing sources, run `npm run build` and refresh the browser. Run `npm run lint` for the React shell and the supplied `validate.ps1` or `validate.sh` for the site checks.

## Screens and data

The dashboard opens at `#h-home`. Each workbench uses `#h-<key>` and each entity register uses `#t-<key>`. The navigation lists the screens by module. The route table is assembled in `src/main.js` and mounted through React Router in `src/app/App.jsx`.

The 195 files in `src/data/` contain the active typed entity definitions, field constraints and registration metadata. Seed functions populate their rows at startup. Edit these modules to change an entity. The older schema.js and schema2.js files are retained as reference. Workbench logic, document generation and role checks are in the existing src/h_*.js, gov.js, rules.js and ui.js modules.

Brand defaults and theme variables live in `src/app/config/`. Browser preferences and shared DOM operations live in `src/lib/`. The canonical field validator is in `src/app/lib/validation.ts`.

## Dependencies

React and React DOM 18.3.1 render the shell. React Router DOM 6.30.2 handles hash navigation. esbuild 0.25.12 bundles application code. Tailwind CSS 3.4.17 with PostCSS 8.5.6 generates utilities. Vite 6.4.1 serves the static output during development. ESLint 9.39.1 and eslint-plugin-react 7.37.5 check the React code.

## BPML source

To refresh the process catalogue from the original spreadsheet, run `python extract.py Auto_Industry_BPML.xlsx src/bpml.js` and rebuild.
