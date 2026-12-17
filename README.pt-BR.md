# ARA 1253 — Assistente de Preços

**English** · [Português](README.pt-BR.md) · [Español](README.es.md) — [README.md](README.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="120" alt="logo">

> Uma bancada violeta de automação para o trabalho repetitivo de preços: aplica um reajuste percentual ao catálogo inteiro, garante um piso de margem mínima, arredonda para terminações de prateleira e entrega a lista de tarefas pronta — local e privado.

Local, privado e trilíngue (EN/PT/ES) — parte da família ARA 12xx (Trabalho, Negócios & Produção).

## O que faz

Dadas as regras (reajuste percentual, margem mínima %, terminação de preço como 0,90) e os itens (custo, preço), calcula o novo preço de cada item — nunca abaixo do piso de margem, arredondado para cima até a terminação escolhida — e lista as tarefas de alteração com preço antigo → novo.

## Demo (determinística, offline)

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

Entrada de exemplo: [`exemplo/dados.json`](exemplo/dados.json)

```bash
./bin/ara1253 automate exemplo/dados.json
```

## Print da tela

![print](assets/print.png)

## Gráfico

![grafico](assets/grafico.svg)

## Como rodar

```bash
./bin/ara1253 serve   # http://127.0.0.1:12530
```

Depois abra a página: inglês por padrão, seletor EN/PT/ES no canto e preferência salva no navegador (localStorage).

## API

API JSON no mesmo servidor local:

- `GET /api/health` → `{"ok":true,"agente":"ara1253","porta":12530}`
- `GET /api/demo`
- `POST /api/automate`

## Testes

```bash
make check
```

## Privacidade

Roda só em `127.0.0.1`, só biblioteca padrão, zero dependências, sem nuvem, sem telemetria, sem rede externa. Seus números nunca saem da sua máquina.

## Limites honestos

Limites honestos: organizador local de preços a partir dos números que você fornece. Não substitui profissional de precificação/finanças, pesquisa de mercado nem orientação tributária oficial.

## Licença

MIT — Copyright (c) 2026 allyxzs. Veja [LICENSE](LICENSE).
