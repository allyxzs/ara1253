# ARA 1253 — Asistente de Precios

**English** · [Português](README.pt-BR.md) · [Español](README.es.md) — [README.md](README.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="120" alt="logo">

> Un banco violeta de automatización para el trabajo repetitivo de precios: aplica un ajuste porcentual a todo el catálogo, garantiza un piso de margen mínimo, redondea a terminaciones de estantería y entrega la lista de tareas lista — local y privado.

Local, privado y trilingüe (EN/PT/ES) — parte de la familia ARA 12xx (Trabajo, Negocios y Producción).

## Qué hace

Dadas las reglas (ajuste porcentual, margen mínimo %, terminación de precio como 0,90) y los artículos (costo, precio), calcula el nuevo precio de cada artículo — nunca bajo el piso de margen, redondeado hacia arriba a la terminación elegida — y lista las tareas de cambio con precio anterior → nuevo.

## Demo (determinista, sin conexión)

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

Entrada de ejemplo: [`exemplo/dados.json`](exemplo/dados.json)

```bash
./bin/ara1253 automate exemplo/dados.json
```

## Captura

![print](assets/print.png)

## Gráfico

![grafico](assets/grafico.svg)

## Cómo ejecutar

```bash
./bin/ara1253 serve   # http://127.0.0.1:12530
```

Luego abre la página: inglés por defecto, selector EN/PT/ES en la esquina y preferencia guardada en el navegador (localStorage).

## API

API JSON en el mismo servidor local:

- `GET /api/health` → `{"ok":true,"agente":"ara1253","porta":12530}`
- `GET /api/demo`
- `POST /api/automate`

## Pruebas

```bash
make check
```

## Privacidad

Funciona solo en `127.0.0.1`, solo biblioteca estándar, cero dependencias, sin nube, sin telemetría, sin red externa. Tus números nunca salen de tu máquina.

## Límites honestos

Límites honestos: organizador local de precios a partir de los números que aportas. No sustituye a un profesional de precios/finanzas, investigación de mercado ni orientación tributaria oficial.

## Licencia

MIT — Copyright (c) 2026 allyxzs. Ver [LICENSE](LICENSE).
