# Guardrail: Frontend

**The control room for your AI agent's wallet.**

See what your agent can spend, what it has spent today, and stop it with one click. This Next.js dashboard talks to the [Guardrail vault contract](https://github.com/Devcyprian/guardrail-contract) through your Freighter wallet.

## What you can do

- **Watch the budget.** Per-transaction cap, daily cap and today's spend at a glance.
- **Hit the brakes.** Guardians can pause and resume all agent spending.
- **Fund the vault.** Deposit tokens straight from Freighter.
- **Stay in control of keys.** Every action is signed in your wallet; nothing is custodied here.

## Quick start

```bash
git clone https://github.com/Devcyprian/guardrail-frontend
cd guardrail-frontend
npm install
npm run dev        # http://localhost:3000
```

Copy `.env.example` to `.env.local` and set:

| Variable | Purpose |
|----------|---------|
| `NEXT_PUBLIC_GUARDRAIL_CONTRACT_ID` | Your deployed Guardrail vault |
| `NEXT_PUBLIC_USDC_CONTRACT_ID` | Token the vault holds (testnet USDC by default) |

You need [Freighter](https://www.freighter.app/) on **Testnet** and a funded account.

## Stack

Next.js 14, React 18, Tailwind CSS, `@stellar/stellar-sdk`, `@stellar/freighter-api`.

## Roadmap

- [ ] Spend history with Stellar Expert links
- [ ] Propose and apply policy changes from the UI, with a timelock countdown
- [ ] Allowlist editor
- [ ] Alerts when the agent nears its daily cap

See [Issues](https://github.com/Devcyprian/guardrail-frontend/issues).

## Ecosystem

| Repo | What |
|------|------|
| [guardrail-contract](https://github.com/Devcyprian/guardrail-contract) | Soroban vault |
| [guardrail-frontend](https://github.com/Devcyprian/guardrail-frontend) | Dashboard (you are here) |
| [guardrail-docs](https://github.com/Devcyprian/guardrail-docs) | Docs |

## License

MIT. See [LICENSE](./LICENSE).
