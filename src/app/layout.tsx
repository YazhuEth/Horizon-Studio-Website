import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Horizon Studio - Web3 Development Agency",
  description:
    "We bring your Web3 projects to life, from smart contracts to complete dApps. Secure, scalable solutions across all blockchains.",
  keywords:
    "web3, blockchain, smart contracts, dapp development, ethereum, solana, solidity, blockchain development, crypto, defi, nft, web3 agency, decentralized applications, metamask integration, wallet connect, token development, blockchain consulting, smart contract audit, web3 frontend, blockchain infrastructure, polygon, arbitrum, optimism, zkSync, base, starknet, cairo, rust, move, substrate, development agency, web development, custom software development, full-stack development, frontend development, backend development, UI/UX design, responsive design, mobile-first, API development, REST API, web applications, SaaS development, digital solutions, tech consulting, software engineering, agile development, react, nextjs, typescript, tailwind, nodejs, modern web development, scalable architecture, cloud solutions, web services, digital transformation, tech innovation, software solutions, professional development, enterprise solutions, startup development, MVP development, code quality, performance optimization, security best practices, technical consulting",
  authors: [{ name: "Horizon Studio" }],
  creator: "Horizon Studio",
  publisher: "Horizon Studio",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://horizonstudio.dev",
    title: "Horizon Studio - Web3 Development Agency",
    description:
      "We bring your Web3 projects to life with reliable code, smooth UX, and lasting support.",
    siteName: "Horizon Studio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Horizon Studio - Web3 Development Agency",
    description:
      "From smart contracts to complete dApps — we bring your Web3 projects to life.",
    creator: "@horizonstdio",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
