# Auto ERP prototype (React + Tailwind)

Clickable ERP prototype for an Indian Tier-1 / Tier-2 auto-component maker, built from the
**Auto Industry BPML** (276 L5 activities, 14 E2E scenarios, 87 RICEFW gaps, 38 KPIs).
Built to the `static-site-creation` rules so it can be lifted into the platform:
entity mock layer, declarative rules on entities, tokens, brand config, string layer, lib seams.

All data is sample data and resets on reload.

## Run

```bash
npm i
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run lint
bash validate.sh   # static-site-creation gate (or validate.ps1 on Windows)
```

Node 18+ is required. The pre-commit hook runs the gate: `git config core.hooksPath .githooks`.

## Branding

Set `VITE_BRAND_NAME` / `VITE_BRAND_MARK` in `.env` (see `.env.example`). Without them the demo
company from `src/data/company.ts` is shown. Users can also change the client name from the
sidebar card (stored through `lib/persist.ts`).

## Screens and routes

Every route is listed in `src/App.tsx`. Hash routing is used so the build works on any static host.

| Route | Screen |
|---|---|
| `#/` | Dashboard |
| `#/docs` | DocsPage |
| `#/w/overview` | Overview |
| `#/w/approvals` | Approvals |
| `#/w/walker` | Walker |
| `#/w/kpi` | Kpi |
| `#/w/docs` | DocLog |
| `#/w/coverage` | Coverage |
| `#/w/rules` | RulesRegistry |
| `#/w/rbac` | Rbac |
| `#/w/gaps` | Gaps |
| `#/w/upload` | Upload |
| `#/w/print` | Print |
| `#/w/schedule` | Schedule |
| `#/w/dispatch` | Dispatch |
| `#/w/pricerev` | PriceRevision |
| `#/w/gate` | Gate |
| `#/w/jobwork` | Jobwork |
| `#/w/stock` | Stock |
| `#/w/mrp` | Mrp |
| `#/w/confirm` | Confirm |
| `#/w/oee` | Oee |
| `#/w/dies` | Dies |
| `#/w/trace` | Trace |
| `#/w/incoming` | Incoming |
| `#/w/ppap` | Ppap |
| `#/w/d8` | EightD |
| `#/w/spc` | Spc |
| `#/w/maint` | Maintenance |
| `#/w/payrun` | PaymentRun |
| `#/w/gstr` | Gstr |
| `#/w/oemrecon` | OemRecon |
| `#/w/fin` | Financials |
| `#/w/proj` | Projects |
| `#/w/rfq` | Rfq |
| `#/e/<entity>` | Entity screen (list, filters, form, detail drawer, document flow, rules) for each of the 195 entities in `src/data/` |

`/docs` is the **BA rule book**: BPML activities, business rules and validation rules per module and
BPML section, with "Copy for BA" (Markdown). Every screen also shows the same three lists in a bar at the top.

## Layout

```
src/
  App.tsx            route map (one place)
  pages/             one file per screen (home, gov, sd, mm, pp, qm, pm, fi, ps, crm) + EntityPage, ModuleBook
  components/ui/     generic kit: Button, Card, PageHeader, StatCard, Badge, Table, Tabs, Modal, Drawer, Field, Bars, LineChart, RuleBox, Tile, Kanban, Toasts, Icon
  components/entity/ entity engine: form, drawer, cells, generic effects
  components/governance/ BPML / rules bar, workbench header
  components/layout/ Shell, Sidebar
  data/              mock layer – one file per entity: interface + spec (lib/validation) + rules (RuleSpec) + rows;
                     index.ts registry; bpml.ts, traceability.ts, approval.ts, demo.ts, company.ts, glossary.ts, qualityRefs.ts
  store/             session store (role, plant, log, toasts) and stock / movement helpers
  lib/               validation.ts (verbatim from nishified-skills/lib), rules.ts (rule engine + named checks),
                     persist.ts, api.ts (mock IRP / EWB / ASN / bank), dom.ts, format.ts, access.ts (RBAC), governance.ts, kpis.ts
  config/            brand.ts, navigation.ts
  strings/           all user-facing copy
  tokens.css         design tokens (colours, radii, shadows, font) – light + dark overrides
tools/codegen.mjs    regenerates src/data/<entity>.ts from tools/state.json (`npm run gen`)
```

### Rules on entities

Each `data/<entity>.ts` exports `<entity>Rules: RuleSpec[]`. Kinds: `guard` (named check run on save or on an
action such as `pgi`), `compute` (expression tree), `flow` (status states), `numbering`, `unique`, `effect`
(cross-entity logging, accounting posting), `flag` (time-based), `access`, `policy` (documented business rule).
Each rule carries its BPML `origin` code and one of the 12 rule classes. `lib/rules.ts` executes them.

## Dependencies (pinned)

| Package | Version | Why |
|---|---|---|
| react, react-dom | 18.3.1 | UI |
| react-router-dom | 6.28.0 | routing |
| vite, @vitejs/plugin-react | 5.4.11, 4.3.3 | dev server and build |
| typescript | 5.6.3 | types |
| tailwindcss, postcss, autoprefixer | 3.4.15, 8.4.49, 10.4.20 | styling |
| eslint, @eslint/js, typescript-eslint, eslint-plugin-react-hooks, globals | 9.14.0, 9.14.0, 8.14.0, 5.0.0, 15.12.0 | lint |

Fonts: Plus Jakarta Sans from Google Fonts (index.html).
