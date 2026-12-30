# Ledger CRM · interactive portfolio demo

A clean, independent English-language CRM prototype demonstrating customer and order administration, revenue reporting, and responsive application design.

**Live demo:** https://ledger-crm-portfolio-demo.habib-blue-boy.chatgpt.site

GitHub Pages deployment is also configured; use the verified public demo above.

## Explore

- Dashboard with paid revenue, outstanding pipeline, customer and order metrics.
- Search/filter customer and order records, add a fictional customer or order, edit existing records and update order statuses.
- Monthly financial reports, status distribution, and downloadable CSV exports.
- Responsive layout, keyboard focus, accessible dialog forms, and reduced-motion support.
- Demo changes are saved in this browser when local storage is available; reset restores the original fictional data.

All names, companies, emails, and transactions are fictional. This portfolio prototype is static and has **no backend**, no authentication, no live payment processing, and no connection to real business systems. Do not enter real personal or financial information.

## Run locally

Requires a modern browser and Python 3 (or any static HTTP server).

```sh
python3 -m http.server 8080 --directory docs
```

Open http://localhost:8080. Source modules use ES module imports so serve the site over HTTP rather than opening the file directly.

## Tests

With Node.js 20+:

```sh
node --test tests/*.mjs
```

The tests cover referential integrity, customer/order validation, payment status reconciliation, search, monthly summaries, CSV formula mitigation and unique IDs.

## Structure

```text
docs/index.html   Application shell and accessible dialog
docs/styles.css   Responsive styles
docs/app.mjs      UI, client-side state, rendering and interactions
docs/model.mjs    Pure business rules and fictional seed data
tests/            Domain model tests
```

Created as an AI-assisted portfolio demonstration for [Habib Hosseinzadeh](https://github.com/habib66hsz).
