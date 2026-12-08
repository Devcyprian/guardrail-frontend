"use client";

import { useState } from "react";
import { shortAddr, formatAmount, CONTRACT_ID } from "@/lib/stellar";

type Tab = "overview" | "spend" | "policy" | "guardian";

export default function Home() {
  const [tab, setTab] = useState<Tab>("overview");
  const [wallet, setWallet] = useState<string | null>(null);
  const [connecting, setConnecting] = useState(false);

  // Mock on-chain state (replace with real contract reads after deploy)
  const [paused, setPaused] = useState(false);
  const [perTxCap] = useState(100_0000000);
  const [dailyCap] = useState(1000_0000000);
  const [dailySpent] = useState(240_0000000);
  const [balance] = useState(4820_0000000);

  async function connectWallet() {
    setConnecting(true);
    try {
      // Freighter integration
      const freighter = await import("@stellar/freighter-api");
      const isConnected = await freighter.isConnected();
      if (!isConnected) {
        await freighter.requestAccess();
      }
      const publicKey = await freighter.getPublicKey();
      setWallet(publicKey);
    } catch (e) {
      console.error(e);
      // Fallback demo mode
      setWallet("GDEMO...TESTNET");
    } finally {
      setConnecting(false);
    }
  }

  return (
    <div className="mx-auto min-h-screen max-w-5xl px-4 py-10">
      {/* Header */}
      <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Guardrail
          </h1>
          <p className="text-sm text-muted">
            On-chain policy engine for autonomous agents · Stellar / Soroban
          </p>
        </div>
        <div className="flex items-center gap-3">
          {wallet ? (
            <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-sm">
              {shortAddr(wallet, 6)}
            </span>
          ) : (
            <button
              onClick={connectWallet}
              disabled={connecting}
              className="btn btn-primary"
            >
              {connecting ? "Connecting…" : "Connect Freighter"}
            </button>
          )}
        </div>
      </header>

      {/* Status strip */}
      <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat label="Vault Balance" value={`${formatAmount(balance)} USDC`} />
        <Stat label="Per-Tx Cap" value={`${formatAmount(perTxCap)}`} />
        <Stat
          label="Daily Spent"
          value={`${formatAmount(dailySpent)} / ${formatAmount(dailyCap)}`}
        />
        <Stat
          label="Status"
          value={paused ? "PAUSED" : "ACTIVE"}
          danger={paused}
        />
      </div>

      {/* Tabs */}
      <div className="mb-6 flex gap-1 rounded-lg border border-white/10 bg-white/5 p-1">
        {(["overview", "spend", "policy", "guardian"] as Tab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 rounded-md px-3 py-2 text-sm font-medium capitalize transition ${
              tab === t ? "bg-white/10 text-paper" : "text-muted hover:text-paper"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Panels */}
      {tab === "overview" && (
        <div className="card space-y-4">
          <h2 className="text-lg font-semibold">How Guardrail works</h2>
          <ol className="list-inside list-decimal space-y-2 text-sm text-paper/80">
            <li>Owner initializes the vault with per-tx and daily caps.</li>
            <li>Anyone can deposit USDC (or the configured token) into the vault.</li>
            <li>
              An agent (or any authorized key) calls <code className="rounded bg-white/10 px-1">spend</code> —
              the contract enforces caps, allowlists, and pause state.
            </li>
            <li>Guardian can pause instantly. Policy changes that raise limits are timelocked.</li>
          </ol>
          <div className="rounded-lg border border-white/10 bg-ink/50 p-4 font-mono text-xs">
            <div className="text-muted">Contract</div>
            <div className="mt-1 break-all">
              {CONTRACT_ID || "Not deployed yet — set NEXT_PUBLIC_GUARDRAIL_CONTRACT_ID"}
            </div>
          </div>
        </div>
      )}

      {tab === "spend" && (
        <div className="card space-y-4">
          <h2 className="text-lg font-semibold">Simulate Spend</h2>
          <p className="text-sm text-muted">
            After deployment this panel will submit a real <code>spend</code> invocation via Freighter.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block text-sm">
              Recipient
              <input
                className="mt-1 w-full rounded-lg border border-white/15 bg-ink px-3 py-2 font-mono text-sm outline-none focus:border-up"
                placeholder="G..."
                defaultValue=""
              />
            </label>
            <label className="block text-sm">
              Amount (USDC)
              <input
                type="number"
                className="mt-1 w-full rounded-lg border border-white/15 bg-ink px-3 py-2 text-sm outline-none focus:border-up"
                placeholder="10.00"
                defaultValue="10"
              />
            </label>
          </div>
          <button className="btn btn-primary" disabled={!wallet}>
            {wallet ? "Submit Spend" : "Connect wallet first"}
          </button>
        </div>
      )}

      {tab === "policy" && (
        <div className="card space-y-4">
          <h2 className="text-lg font-semibold">Propose Policy Change</h2>
          <p className="text-sm text-muted">
            Changes that increase risk are subject to the configured timelock before they can be applied.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block text-sm">
              New Per-Tx Cap
              <input
                type="number"
                className="mt-1 w-full rounded-lg border border-white/15 bg-ink px-3 py-2 text-sm outline-none focus:border-up"
                placeholder="200"
              />
            </label>
            <label className="block text-sm">
              New Daily Cap
              <input
                type="number"
                className="mt-1 w-full rounded-lg border border-white/15 bg-ink px-3 py-2 text-sm outline-none focus:border-up"
                placeholder="2000"
              />
            </label>
          </div>
          <div className="flex gap-2">
            <button className="btn btn-primary" disabled={!wallet}>
              Propose
            </button>
            <button className="btn btn-ghost" disabled={!wallet}>
              Apply (after timelock)
            </button>
          </div>
        </div>
      )}

      {tab === "guardian" && (
        <div className="card space-y-4">
          <h2 className="text-lg font-semibold">Guardian Controls</h2>
          <p className="text-sm text-muted">
            Only the configured guardian address can pause or unpause the vault.
          </p>
          <div className="flex items-center gap-4">
            <span className={`text-sm font-medium ${paused ? "text-down" : "text-up"}`}>
              Vault is {paused ? "PAUSED" : "ACTIVE"}
            </span>
            <button
              className={paused ? "btn btn-primary" : "btn btn-danger"}
              onClick={() => setPaused(!paused)}
              disabled={!wallet}
            >
              {paused ? "Unpause" : "Emergency Pause"}
            </button>
          </div>
        </div>
      )}

      <footer className="mt-16 border-t border-white/10 pt-6 text-center text-xs text-muted">
        Guardrail · Open source · Built for Stellar Wave · MIT License
      </footer>
    </div>
  );
}

function Stat({
  label,
  value,
  danger,
}: {
  label: string;
  value: string;
  danger?: boolean;
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
      <div className="text-xs text-muted">{label}</div>
      <div className={`mt-1 font-mono text-sm font-medium ${danger ? "text-down" : ""}`}>
        {value}
      </div>
    </div>
  );
}
