import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { QueryProvider } from "@/providers/QueryProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0a12",
};

export const metadata: Metadata = {
  title: "Monad Explorer | Web3 Wallet Viewer",
  description:
    "A sleek Web3 wallet viewer for the Monad blockchain. Check wallet balances, view transaction history, and explore the Monad testnet.",
  keywords: [
    "Monad",
    "blockchain",
    "Web3",
    "wallet",
    "balance checker",
    "crypto",
    "testnet",
  ],
  authors: [{ name: "Monad Explorer" }],
  creator: "Monad Explorer",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Monad Explorer | Web3 Wallet Viewer",
    description:
      "A sleek Web3 wallet viewer for the Monad blockchain. Check wallet balances and explore the ecosystem.",
    siteName: "Monad Explorer",
  },
  twitter: {
    card: "summary_large_image",
    title: "Monad Explorer | Web3 Wallet Viewer",
    description:
      "A sleek Web3 wallet viewer for the Monad blockchain. Check wallet balances and explore the ecosystem.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} antialiased min-h-screen`}>
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
