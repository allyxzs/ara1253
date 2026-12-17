# ARA 1253 — Pricing Assistant

**English** · [Português](README.pt-BR.md) · [Español](README.es.md) — [README.md](README.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="120" alt="logo">

> A violet automation bench for repetitive price work: apply a percentage adjustment to a whole catalog, enforce a minimum margin floor, round to shelf-friendly endings and get a ready task list — local and private.

Local, private, trilingual (EN/PT/ES) — part of the ARA 12xx family (Work, Business & Production).

## What it does

Given rules (percent adjustment, minimum margin %, price ending such as 0.90) and items (cost, price), it computes the new price for each item — never below the margin floor, rounded up to the chosen ending — and lists the change tasks with old → new prices.

## Demo (deterministic, offline)

```bash
./bin/ara1253 demo
```

```json
{
  "summary": {
    "changed": 4,
    "total": 4,
    "avgChangePct": 8.39,
    "floored": 1
  },
  "items": [
    {
      "name": "Shampoo",
      "cost": 9,
      "oldPrice": 14.9,
      "newPrice": 15.9,
      "changePct": 6.71,
      "marginPct": 43.4,
      "floored": false
    },
    {
      "name": "Soap bar",
      "cost": 3.2,
      "oldPrice": 4.5,
      "newPrice": 4.9,
      "changePct": 8.89,
      "marginPct": 34.69,
      "floored": false
    },
    {
      "name": "Towel",
      "cost": 18,
      "oldPrice": 29.9,
      "newPrice": 31.9,
      "changePct": 6.69,
      "marginPct": 43.57,
      "floored": false
    },
    {
      "name": "Toothpaste",
      "cost": 6.5,
      "oldPrice": 8,
      "newPrice": 8.9,
      "changePct": 11.25,
      "marginPct": 26.97,
      "floored": true
    }
  ],
  "tasks": [
    "Update Shampoo: 14.90 -> 15.90",
    "Update Soap bar: 4.50 -> 4.90",
    "Update Towel: 29.90 -> 31.90",
    "Update Toothpaste: 8.00 -> 8.90"
  ]
}
```

Example input: [`exemplo/dados.json`](exemplo/dados.json)

```bash
./bin/ara1253 automate exemplo/dados.json
```

## Screenshot

![print](assets/print.png)

## Chart

![grafico](assets/grafico.svg)

## Run

```bash
./bin/ara1253 serve   # http://127.0.0.1:12530
```

Then open the page: English by default, EN/PT/ES selector in the corner, preference saved in your browser (localStorage).

## API

JSON API on the same local server:

- `GET /api/health` → `{"ok":true,"agente":"ara1253","porta":12530}`
- `GET /api/demo`
- `POST /api/automate`

## Tests

```bash
make check
```

## Privacy

Runs only on `127.0.0.1`, standard library only, zero dependencies, no cloud, no telemetry, no external network. Your numbers never leave your machine.

## Honest limits

Honest limits: a local pricing organizer based on numbers you provide. It does not replace a pricing/finance professional, market research or official tax guidance.

## License

MIT — Copyright (c) 2026 allyxzs. See [LICENSE](LICENSE).
