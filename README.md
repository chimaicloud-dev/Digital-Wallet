# Bank Wallet

A mobile-first digital wallet app. Users can register, mine earnings, manage plans, and withdraw funds. Built with React + Vite + TypeScript, all state stored in `localStorage` — no backend or database required.

---

## Tech Stack

- **Frontend**: React 19, Vite 7, TypeScript, Tailwind CSS v4, Framer Motion
- **Routing**: Wouter
- **State**: `localStorage` (no backend dependency)
- **Package manager**: pnpm workspaces

---

## Local Development

### Prerequisites

- [Node.js](https://nodejs.org/) 20+
- [pnpm](https://pnpm.io/) 9+ — `npm install -g pnpm`

### Setup

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/bank-wallet.git
cd bank-wallet

# Install dependencies
pnpm install

# Start the dev server (opens at http://localhost:3000)
PORT=3000 BASE_PATH=/ pnpm --filter @workspace/bank-wallet run dev
```

### Build for production

```bash
pnpm --filter @workspace/bank-wallet run build
# Output → artifacts/bank-wallet/dist/public/
```

---

## Deploy to Vercel

### One-click deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

1. Push this repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Vercel auto-detects the `vercel.json` at the root — **no manual configuration needed**.
4. Click **Deploy**.

### What `vercel.json` does

| Setting | Value | Why |
|---|---|---|
| `buildCommand` | `pnpm --filter @workspace/bank-wallet run build` | Builds only the frontend from the monorepo |
| `outputDirectory` | `artifacts/bank-wallet/dist/public` | Where Vite writes the production bundle |
| `installCommand` | `pnpm install` | Uses pnpm to respect the workspace lockfile |
| `rewrites` | `/* → /index.html` | Enables client-side SPA routing |

---

## Environment Variables

This app has **no required environment variables** — it runs entirely in the browser with `localStorage`.

For local development the dev server reads two optional vars:

| Variable | Default | Purpose |
|---|---|---|
| `PORT` | `3000` | Port the Vite dev server listens on |
| `BASE_PATH` | `/` | URL base path (leave as `/` for Vercel) |

You do **not** need to set these on Vercel — the production build is a static site.

---

## Project Structure

```
bank-wallet/
├── artifacts/
│   └── bank-wallet/          # React + Vite SPA
│       ├── src/
│       │   ├── pages/        # Route components
│       │   ├── components/   # Shared UI components
│       │   ├── store/        # localStorage user state
│       │   └── App.tsx       # Router
│       ├── index.html
│       └── vite.config.ts
├── lib/                      # Shared workspace packages
├── vercel.json               # Vercel deployment config
└── pnpm-workspace.yaml
```

---

## App Features

- **Welcome / Auth** — Register or log in; state persists across sessions via `localStorage`
- **Dashboard** — Balance card, mine button, Telegram community link
- **Mining** — Free miner (one-time ₦96,000) or plan-based token mining
- **Plans** — Basic / Silver / Gold / Diamond with increasing token rewards
- **Withdraw** — Enter bank details + withdrawal code to debit balance
- **Transaction History** — OPay-style cards showing mining credits and withdrawals with recipient details

### Withdrawal codes (demo)
`729143` · `485362` · `617489` · `930271` · `581634`

### Payment account (demo)
**OPAY · AGBAI SUNDAY EKE · 8030865173**

---

## Vercel Deployment Checklist

- [x] No hardcoded `localhost` URLs in app code
- [x] No Replit-specific environment variables required at build time
- [x] SPA rewrites configured in `vercel.json`
- [x] `pnpm install` compatible with Vercel's build environment
- [x] Production build outputs to `artifacts/bank-wallet/dist/public`
- [x] All Replit plugin dependencies removed
