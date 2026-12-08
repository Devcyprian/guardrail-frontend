/**
 * Stellar / Freighter helpers for Guardrail dashboard.
 * Replace CONTRACT_ID after deploying to testnet.
 */

export const NETWORK = "TESTNET";
export const HORIZON_URL = "https://horizon-testnet.stellar.org";
export const SOROBAN_RPC_URL = "https://soroban-testnet.stellar.org";

// Set this after you deploy the contract
export const CONTRACT_ID =
  process.env.NEXT_PUBLIC_GUARDRAIL_CONTRACT_ID || "";

export const USDC_TESTNET =
  process.env.NEXT_PUBLIC_USDC_CONTRACT_ID ||
  "CBIELTK6YBZJU5UP2WW93SYVV5TFSN55F6RP4O5QKWRV6S7J6N2OQK2M"; // placeholder

export function shortAddr(addr: string, chars = 4): string {
  if (!addr || addr.length < 10) return addr;
  return `${addr.slice(0, chars + 1)}…${addr.slice(-chars)}`;
}

export function formatAmount(stroops: bigint | number, decimals = 7): string {
  const n = typeof stroops === "bigint" ? Number(stroops) : stroops;
  return (n / 10 ** decimals).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 4,
  });
}
