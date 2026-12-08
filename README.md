<div align="center">

# Guardrail Dashboard

### The control room for your AI agent's wallet

![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)
![Next.js](https://img.shields.io/badge/Next.js-14-black)
![Wallet](https://img.shields.io/badge/wallet-Freighter-5B3FD9)
![Network](https://img.shields.io/badge/network-Stellar%20testnet-black)

</div>

---

Giving an AI agent a wallet should not mean losing sight of it. The Guardrail Dashboard shows what your agent is allowed to spend, what it has spent today, and lets a human stop it with one click. It talks directly to the [Guardrail vault contract](https://github.com/Guardrail-protocol/guardrail-contract) through your Freighter wallet; there is no backend and no custody.

## Features

| Feature | What you get |
|---------|--------------|
| **Budget at a glance** | Per-transaction cap, daily cap and today's spend |
| **Kill switch** | Guardians pause and resume all agent spending |
| **Fund the vault** | Deposit tokens straight from Freighter |
| **Self-custody** | Every action is signed in your wallet; keys never touch the app |
| **Zero backend** | Reads and writes go straight to Soroban RPC |

## How it fits

```mermaid
flowchart LR
    U[You in the browser] -- "sign with Freighter" --> D[Guardrail Dashboard]
    D -- "Soroban RPC" --> V[Guardrail vault contract]
    A[AI agent] -- "spend" --> V
    V -- "token transfer" --> R[Recipient]
```

## Quick start

```bash
git clone https://github.com/Guardrail-protocol/guardrail-frontend
cd guardrail-frontend
npm install
npm run dev        # http://localhost:3000
```

Create `.env.local`:

```bash
NEXT_PUBLIC_GUARDRAIL_CONTRACT_ID=C...   # your deployed vault
NEXT_PUBLIC_USDC_CONTRACT_ID=C...        # token the vault holds
```

You need [Freighter](https://www.freighter.app/) set to **Testnet** and a funded account (Friendbot). Deploy a vault first with the [contract repo](https://github.com/Guardrail-protocol/guardrail-contract#deploy-and-use-on-testnet).

## Scripts

| Command | What it does |
|---------|--------------|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Lint |

## Tech stack

Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, `@stellar/stellar-sdk`, `@stellar/freighter-api`.

## Project structure

```
app/          Pages and layout
lib/          Stellar and contract helpers
```

## Roadmap

- [ ] Spend history with Stellar Expert links
- [ ] Policy editor with a live timelock countdown
- [ ] Allowlist editor
- [ ] Daily cap meter with warnings
- [ ] Alerts when the agent nears its cap
- [ ] Mobile layout

See [Issues](https://github.com/Guardrail-protocol/guardrail-frontend/issues); several are tagged `good first issue`.

## Contributing

Pick an issue, comment that you are on it, open a PR. Run `npm run build` before pushing.

## Ecosystem

| Repo | What |
|------|------|
| [guardrail-contract](https://github.com/Guardrail-protocol/guardrail-contract) | Soroban vault |
| [guardrail-frontend](https://github.com/Guardrail-protocol/guardrail-frontend) | Dashboard (you are here) |
| [guardrail-docs](https://github.com/Guardrail-protocol/guardrail-docs) | Docs |
| [bitscan](https://github.com/Bitscan-dev/bitscan) | Soroban security linter |

## License

MIT. See [LICENSE](./LICENSE).
