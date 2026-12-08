import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Guardrail — On-chain Agent Policy Engine",
  description:
    "Policy-enforced vault for autonomous agents on Stellar. Spend caps, allowlists, guardian kill switch.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
