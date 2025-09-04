"use client";

import { useState, useEffect } from "react";

export default function WhatWeDo() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -100px 0px",
      }
    );

    const element = document.getElementById("services");
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  return (
    <section
      id="services"
      className="relative min-h-screen flex items-center justify-center overflow-hidden py-16 md:py-20 lg:py-24"
      style={{ backgroundColor: "#050505" }}
    >
      {/* Subtle background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/6 w-32 h-32 bg-sky-400/10 rounded-full blur-2xl animate-pulse"></div>
        <div
          className="absolute bottom-1/3 right-1/6 w-32 h-32 bg-cyan-400/10 rounded-full blur-2xl animate-pulse"
          style={{ animationDelay: "3s" }}
        ></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-left px-4 sm:px-6 md:px-8 max-w-[95%] sm:max-w-[90%] mx-auto w-full">
        {/* Main heading */}
        <div
          className={`transition-all duration-1000 delay-200 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
          }`}
        >
          <h2 className="font-inter text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-7xl 2xl:text-8xl font-semibold mb-8 sm:mb-10 md:mb-12 leading-[1.1] tracking-[-0.04em] ml-0">
            <span
              className="font-bold"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(112, 190, 250) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              What we do
            </span>
          </h2>
        </div>

        {/* Services Grid */}
        <div className="space-y-6 sm:space-y-8">
          {/* First row - 2 cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {[
              {
                title: "Website & DApps",
                description:
                  "Full-stack web applications and decentralized apps built with React, Next.js, and Web3 technologies. From landing pages to DeFi platforms with wallet integration and smart contract interaction.",
                mockup: (
                  <div className="relative bg-gradient-to-br from-gray-900/90 via-gray-800/80 to-gray-900/90 rounded-2xl p-6 border border-gray-600/30 backdrop-blur-sm overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-400/50 to-transparent"></div>
                    <div className="space-y-5">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/25">
                          <div className="w-4 h-4 rounded-lg bg-white/90"></div>
                        </div>
                        <div className="text-base font-medium text-gray-200">
                          Web3 Dashboard
                        </div>
                        <div className="ml-auto w-2 h-2 bg-emerald-400 rounded-full shadow-sm shadow-emerald-400/50"></div>
                      </div>

                      <div className="grid grid-cols-3 gap-3">
                        <div className="h-20 bg-gradient-to-br from-blue-500/15 to-blue-600/25 rounded-xl border border-blue-500/20 flex items-end p-3">
                          <div className="text-xs font-medium text-blue-300">
                            Analytics
                          </div>
                        </div>
                        <div className="h-20 bg-gradient-to-br from-purple-500/15 to-purple-600/25 rounded-xl border border-purple-500/20 flex items-end p-3">
                          <div className="text-xs font-medium text-purple-300">
                            Trading
                          </div>
                        </div>
                        <div className="h-20 bg-gradient-to-br from-emerald-500/15 to-emerald-600/25 rounded-xl border border-emerald-500/20 flex items-end p-3">
                          <div className="text-xs font-medium text-emerald-300">
                            Portfolio
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-400 font-mono">
                          0x1234...5678
                        </span>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                          <span className="text-emerald-400 text-xs font-medium">
                            Connected
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ),
              },
              {
                title: "Telegram Bots",
                description:
                  "Advanced trading bots and automation tools for Telegram with real-time market data",
                mockup: (
                  <div className="relative bg-gradient-to-br from-gray-900/90 via-gray-800/80 to-gray-900/90 rounded-2xl p-6 border border-gray-600/30 backdrop-blur-sm overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-400/50 to-transparent"></div>
                    <div className="space-y-5">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-white text-sm font-bold shadow-lg shadow-purple-500/25">
                          AI
                        </div>
                        <div className="text-base font-medium text-gray-200">
                          Trading Assistant
                        </div>
                        <div className="ml-auto w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                      </div>

                      <div className="space-y-3">
                        <div className="bg-gray-800/60 rounded-xl px-4 py-3 border border-gray-700/40">
                          <div className="text-sm text-gray-200 mb-1">
                            ETH/USDT: $4,982.15
                          </div>
                          <div className="text-xs text-green-400 font-medium">
                            +3.2% • 24h
                          </div>
                        </div>
                        <div className="bg-gray-800/60 rounded-xl px-4 py-3 border border-green-500/20">
                          <div className="text-sm text-green-300 font-medium">
                            Order Executed
                          </div>
                          <div className="text-xs text-gray-400">
                            Buy @ $4,975.00
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-400">
                          P&L:{" "}
                          <span className="text-green-400 font-semibold">
                            +$247.50
                          </span>
                        </span>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                          <span className="text-green-400 text-xs font-medium">
                            Active
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ),
              },
            ].map((service, index) => (
              <div
                key={index}
                className={`group relative overflow-hidden rounded-3xl bg-gradient-to-br from-gray-900/40 via-gray-800/20 to-gray-900/40 backdrop-blur-xl border border-gray-700/40 hover:border-gray-600/60 transition-all duration-700 hover:scale-[1.02] cursor-pointer shadow-2xl hover:shadow-3xl ${
                  isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-8 opacity-0"
                }`}
                style={{
                  transitionDelay: `${400 + index * 200}ms`,
                  transitionDuration: "800ms",
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] via-transparent to-white/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

                <div className="relative z-10 p-6 sm:p-8">
                  <div className="mb-6 sm:mb-8">{service.mockup}</div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300 group-hover:bg-clip-text transition-all duration-500">
                    {service.title}
                  </h3>

                  <p className="text-gray-300 text-sm sm:text-base leading-relaxed group-hover:text-gray-200 transition-colors duration-300">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Second row - 3 cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                title: "Smart Contracts",
                description:
                  "Secure and audited smart contracts for EVM and Solana ecosystems",
                mockup: (
                  <div className="relative bg-gradient-to-br from-gray-900/90 via-gray-800/80 to-gray-900/90 rounded-2xl p-6 border border-gray-600/30 backdrop-blur-sm overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent"></div>
                    <div className="space-y-5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center">
                            <div className="w-3 h-3 rounded bg-emerald-400"></div>
                          </div>
                          <div className="text-base font-medium text-gray-200">
                            Contract.sol
                          </div>
                        </div>
                        <div className="text-xs text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                          Verified
                        </div>
                      </div>

                      <div className="bg-gray-900/60 rounded-xl p-4 border border-gray-700/40 font-mono text-sm">
                        <div className="text-purple-300">
                          function{" "}
                          <span className="text-blue-300">transfer</span>(){" "}
                          {"{"}
                        </div>
                        <div className="text-gray-400 ml-4">
                          require(amount {">"} 0);
                        </div>
                        <div className="text-gray-400 ml-4">
                          balances[sender] -= amount;
                        </div>
                        <div className="text-purple-300">{"}"}</div>
                      </div>

                      <div className="flex items-center gap-3 text-sm">
                        <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                        <span className="text-emerald-400 font-medium">
                          Mainnet
                        </span>
                      </div>
                    </div>
                  </div>
                ),
              },
              {
                title: "Sniping Services",
                description:
                  "High-performance sniping bots and MEV solutions for competitive trading",
                mockup: (
                  <div className="relative bg-gradient-to-br from-gray-900/90 via-gray-800/80 to-gray-900/90 rounded-2xl p-6 border border-gray-600/30 backdrop-blur-sm overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-orange-400/50 to-transparent"></div>
                    <div className="space-y-5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-orange-500/20 border border-orange-500/30 flex items-center justify-center">
                            <div className="w-3 h-3 rounded bg-orange-400"></div>
                          </div>
                          <div className="text-base font-medium text-gray-200">
                            Sniper Pro
                          </div>
                        </div>
                        <div className="text-xs text-orange-400 bg-orange-500/10 px-3 py-1 rounded-full border border-orange-500/20">
                          Ready
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-gray-800/60 rounded-xl p-4 border border-gray-700/40 text-center">
                          <div className="text-xs text-gray-400 mb-1">
                            Speed
                          </div>
                          <div className="text-lg font-bold text-orange-400">
                            too fast
                          </div>
                        </div>
                        <div className="bg-gray-800/60 rounded-xl p-4 border border-gray-700/40 text-center">
                          <div className="text-xs text-gray-400 mb-1">
                            Success
                          </div>
                          <div className="text-lg font-bold text-emerald-400">
                            99%
                          </div>
                        </div>
                      </div>

                      <div className="text-sm text-gray-400 font-mono">
                        Target: 0xabc...def
                      </div>
                    </div>
                  </div>
                ),
              },
              {
                title: "Custom Services",
                description:
                  "Tailored blockchain solutions and on-demand development for your specific requirements",
                mockup: (
                  <div className="relative bg-gradient-to-br from-gray-900/90 via-gray-800/80 to-gray-900/90 rounded-2xl p-6 border border-gray-600/30 backdrop-blur-sm overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent"></div>
                    <div className="space-y-5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center">
                            <div className="w-3 h-3 rounded bg-cyan-400"></div>
                          </div>
                          <div className="text-base font-medium text-gray-200">
                            On Demand
                          </div>
                        </div>
                        <div className="text-xs text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20">
                          Available
                        </div>
                      </div>

                      <div className="space-y-3">
                        <div className="bg-gray-800/60 rounded-xl p-4 border border-gray-700/40">
                          <div className="text-sm text-gray-200 mb-2">
                            Custom Requirements
                          </div>
                          <div className="flex gap-2">
                            <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                            <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                            <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                            <div className="w-2 h-2 bg-pink-400 rounded-full"></div>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-400">Consultation</span>
                        <span className="text-cyan-400 font-medium">Free</span>
                      </div>
                    </div>
                  </div>
                ),
              },
            ].map((service, index) => (
              <div
                key={index}
                className={`group relative overflow-hidden rounded-3xl bg-gradient-to-br from-gray-900/40 via-gray-800/20 to-gray-900/40 backdrop-blur-xl border border-gray-700/40 hover:border-gray-600/60 transition-all duration-700 hover:scale-[1.02] cursor-pointer shadow-2xl hover:shadow-3xl ${
                  isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-8 opacity-0"
                }`}
                style={{
                  transitionDelay: `${800 + index * 200}ms`,
                  transitionDuration: "800ms",
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] via-transparent to-white/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

                <div className="relative z-10 p-6 sm:p-8">
                  <div className="mb-6 sm:mb-8">{service.mockup}</div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300 group-hover:bg-clip-text transition-all duration-500">
                    {service.title}
                  </h3>

                  <p className="text-gray-300 text-sm sm:text-base leading-relaxed group-hover:text-gray-200 transition-colors duration-300">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
