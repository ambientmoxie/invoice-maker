# Invoice Maker

A simple Svelte 5 app to make invoices and quotes. No database: everything is JSON, saved in your browser, and the app builds as a static site.

<img src="./docs/cover.png" width="500"/>

## Features

- Invoice or quote (quotes get a random number).
- Line items priced from your daily rate × duration. No duration means a fixed price you type yourself.
- Optional notes per line, shown on a second page.
- Subtotal, VAT and total.
- Download as PDF, import/export as JSON.
- Autosave, so closing the tab loses nothing.

## Run

```bash
npm install
npm run dev
```

Or with [Docker](https://www.docker.com/products/docker-desktop/):

```bash
docker compose up
```

Then open http://localhost:5173/invoice.

## Your info

Your details stay out of the code. Copy `profile.example.json` to `profile.json`, fill it in, and click `Upload info` in the app. It's kept in your browser, so `Reset Document` keeps it too.
