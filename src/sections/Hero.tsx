"use client";

import { useState, useEffect } from "react";
import Navbar from "../components/layout/Navbar";
import FluidBackground from "../components/FluidBackground";

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: "#050505" }}
    >
      <Navbar />

      <FluidBackground />

      {/* Main content */}
      <div className="relative z-10 text-center px-6 max-w-7xl mx-auto">
        {/* Main title */}
        <div
          className={`transition-all duration-1000 delay-200 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
          }`}
        >
          <h1 className="font-inter text-6xl md:text-8xl lg:text-9xl xl:text-[10rem] font-medium mb-6 leading-[0.82] tracking-[-0.02em] bg-gradient-to-r from-white via-sky-100 to-sky-300 bg-clip-text text-transparent">
            Horizon <span className="font-light">Studio</span>
          </h1>
        </div>

        {/* Subtitle */}
        <div
          className={`transition-all duration-1000 delay-400 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <p className="font-inter text-lg md:text-xl text-white/60 mb-12 max-w-3xl mx-auto leading-relaxed font-normal tracking-[-0.01em]">
            From smart contracts to full dApps — we bring your Web3 projects to
            life with secure, scalable solutions across all blockchains.
          </p>
        </div>

        {/* Navigation-style button container */}
        <div
          className={`transition-all duration-1000 delay-600 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
        >
          <div className="relative bg-black/60 border border-white/30 rounded-full p-2 max-w-md mx-auto">
            {/* Sliding indicator */}
            <div
              id="hero-indicator"
              className="absolute top-2 bottom-2 bg-white/10 rounded-full transition-all duration-300 ease-out"
              style={{
                left: "calc(50% + 4px)",
                width: "calc(50% - 12px)",
              }}
            ></div>

            {/* Buttons */}
            <div className="relative z-10 flex">
              <button
                id="hero-services-btn"
                className="group flex-1 px-6 py-3 font-medium transition-all duration-300 text-base rounded-full relative overflow-hidden"
                onClick={() => {
                  const element = document.getElementById("services");
                  if (element) {
                    element.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                onMouseEnter={() => {
                  const indicator = document.getElementById("hero-indicator");
                  const servicesGradient =
                    document.getElementById("services-gradient");
                  const projectGradient =
                    document.getElementById("project-gradient");
                  if (indicator) {
                    indicator.style.left = "8px";
                    indicator.style.width = "calc(50% - 12px)";
                  }
                  const servicesNormal =
                    document.getElementById("services-normal");
                  const projectNormal =
                    document.getElementById("project-normal");
                  if (servicesGradient) servicesGradient.style.opacity = "1";
                  if (servicesNormal) servicesNormal.style.opacity = "0";
                  if (projectGradient) projectGradient.style.opacity = "0";
                  if (projectNormal) projectNormal.style.opacity = "1";
                }}
                onMouseLeave={() => {
                  const indicator = document.getElementById("hero-indicator");
                  const servicesGradient =
                    document.getElementById("services-gradient");
                  const projectGradient =
                    document.getElementById("project-gradient");
                  if (indicator) {
                    indicator.style.left = "calc(50% + 4px)";
                    indicator.style.width = "calc(50% - 12px)";
                  }
                  const servicesNormal =
                    document.getElementById("services-normal");
                  const projectNormal =
                    document.getElementById("project-normal");
                  if (servicesGradient) servicesGradient.style.opacity = "0";
                  if (servicesNormal) servicesNormal.style.opacity = "1";
                  if (projectGradient) projectGradient.style.opacity = "1";
                  if (projectNormal) projectNormal.style.opacity = "0";
                }}
              >
                <span className="relative inline-block">
                  <span
                    id="services-normal"
                    className="text-gray-400 transition-opacity duration-300"
                  >
                    Our Services
                  </span>
                  <span
                    id="services-gradient"
                    className="absolute top-0 left-0 bg-gradient-to-r from-white to-sky-300 bg-clip-text text-transparent opacity-0 transition-opacity duration-300"
                  >
                    Our Services
                  </span>
                </span>
              </button>
              <button
                id="hero-project-btn"
                className="group flex-1 px-6 py-3 font-medium transition-all duration-300 text-base rounded-full flex items-center justify-center space-x-2 relative overflow-hidden"
                onClick={() => {
                  const element = document.getElementById("contact");
                  if (element) {
                    element.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                onMouseEnter={() => {
                  const indicator = document.getElementById("hero-indicator");
                  if (indicator) {
                    indicator.style.left = "calc(50% + 4px)";
                    indicator.style.width = "calc(50% - 12px)";
                  }
                }}
              >
                <span className="relative inline-block">
                  <span
                    id="project-normal"
                    className="text-gray-400 transition-opacity duration-300 opacity-0"
                  >
                    Start Project
                  </span>
                  <span
                    id="project-gradient"
                    className="absolute top-0 left-0 bg-gradient-to-r from-white to-sky-300 bg-clip-text text-transparent opacity-100 transition-opacity duration-300"
                  >
                    Start Project
                  </span>
                </span>
                <svg
                  className="w-4 h-4 text-sky-200 transition-all duration-300 group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-10 w-1 h-1 bg-white/20 rounded-full animate-pulse" />
        <div
          className="absolute top-1/3 right-20 w-1 h-1 bg-white/15 rounded-full animate-pulse"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute bottom-1/4 left-1/4 w-1 h-1 bg-white/25 rounded-full animate-pulse"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="absolute bottom-1/3 right-1/3 w-1 h-1 bg-white/20 rounded-full animate-pulse"
          style={{ animationDelay: "3s" }}
        />
      </div>

      {/* Subtle gradient fade for smooth transition */}
      <div className="absolute bottom-[-50px] left-0 right-0 h-18 md:h-28 lg:h-36 pointer-events-none">
        <div className="w-full h-full bg-gradient-to-t from-[#050505] via-[#050505]/30 to-transparent blur-md"></div>
      </div>
    </section>
  );
}
