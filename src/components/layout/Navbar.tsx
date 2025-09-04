"use client";

import { useState, useEffect } from "react";

export default function Navbar() {
  const [isVisible, setIsVisible] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleMouseEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
    const container = e.currentTarget.parentElement;
    const indicator = container?.querySelector(
      ".sliding-indicator"
    ) as HTMLElement;
    const gradientText = e.currentTarget.querySelector(
      ".gradient-text"
    ) as HTMLElement;

    if (indicator && container) {
      const rect = e.currentTarget.getBoundingClientRect();
      const containerRect = container.getBoundingClientRect();
      const left = rect.left - containerRect.left;

      indicator.style.left = `${left}px`;
      indicator.style.width = `${rect.width}px`;
      indicator.style.opacity = "1";
      indicator.style.boxShadow = "0 0 10px rgba(56, 189, 248, 0.2)";

      if (gradientText) {
        gradientText.style.opacity = "1";
      }
    }
  };

  const handleMouseLeaveLink = (e: React.MouseEvent<HTMLButtonElement>) => {
    const gradientText = e.currentTarget.querySelector(
      ".gradient-text"
    ) as HTMLElement;

    if (gradientText) {
      gradientText.style.opacity = "0";
    }
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const indicator = e.currentTarget.querySelector(
      ".sliding-indicator"
    ) as HTMLElement;

    if (indicator) {
      indicator.style.opacity = "0";
      indicator.style.boxShadow = "none";
    }
  };

  return (
    <nav
      className={`absolute top-0 left-0 right-0 z-50 transition-all duration-700 ${
        isVisible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
      }`}
    >
      <div className="container mx-auto px-6 py-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <div className="relative w-8 h-8 bg-white border-2 border-white rounded-sm cursor-pointer flex items-center justify-center">
              <span className="text-black font-bold text-xs tracking-tight">
                HO
              </span>
              <div className="absolute top-1 left-1 w-2 h-0.5 bg-black"></div>
              <div className="absolute bottom-1 right-1 w-2 h-0.5 bg-black"></div>
            </div>
          </div>

          {/* Main navigation */}
          <div className="hidden md:flex items-center absolute left-1/2 transform -translate-x-1/2">
            <div className="relative bg-black/70 backdrop-blur-xl border border-white/15 rounded-full px-4 py-2">
              <div
                className="flex items-center space-x-2 relative"
                onMouseLeave={handleMouseLeave}
              >
                {/* Selection indicator */}
                <div className="sliding-indicator absolute inset-y-1 bg-white/5 border border-sky-200/40 rounded-full transition-all duration-300 ease-out opacity-0 pointer-events-none"></div>

                {/* Navigation items */}
                {["Services", "Process", "Team", "FAQ", "Contact"].map(
                  (item) => (
                    <button
                      key={item}
                      onClick={() => {
                        const sectionId =
                          item === "Services" ? "services" : item.toLowerCase();
                        const element = document.getElementById(sectionId);
                        if (element) {
                          element.scrollIntoView({ behavior: "smooth" });
                        }
                      }}
                      className="relative px-4 py-2 text-gray-400 transition-all duration-300 text-sm font-medium cursor-pointer rounded-full group"
                      onMouseEnter={handleMouseEnter}
                      onMouseLeave={handleMouseLeaveLink}
                    >
                      <div className="relative z-10">
                        <span className="text-gray-400">{item}</span>
                        <span className="gradient-text absolute inset-0 bg-gradient-to-r from-white to-sky-300 bg-clip-text text-transparent opacity-0 transition-opacity duration-300 ease-out">
                          {item}
                        </span>
                      </div>
                    </button>
                  )
                )}
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="hidden md:block">
            <a
              href="https://calendly.com/horizon-studio/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="relative group px-6 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 hover:border-white/30 text-white rounded-full font-medium transition-all duration-300 text-sm inline-block"
            >
              <span className="relative z-10 flex items-center space-x-2">
                <span>Book a Meeting</span>
                <svg
                  className="w-4 h-4 transition-transform duration-300 group-hover:scale-110"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </span>
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-sky-400/20 to-cyan-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm"></div>
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-white p-2 relative group"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <div className="w-6 h-6 flex flex-col justify-center items-center space-y-1 transition-all duration-300">
              <div
                className={`w-5 h-0.5 bg-white transition-all duration-300 ${
                  isMobileMenuOpen ? "rotate-45 translate-y-1.5" : ""
                }`}
              ></div>
              <div
                className={`w-5 h-0.5 bg-white transition-all duration-300 ${
                  isMobileMenuOpen ? "opacity-0" : ""
                }`}
              ></div>
              <div
                className={`w-5 h-0.5 bg-white transition-all duration-300 ${
                  isMobileMenuOpen ? "-rotate-45 -translate-y-1.5" : ""
                }`}
              ></div>
            </div>
          </button>
        </div>
      </div>

      {/* Mobile menu dropdown */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 transition-all duration-300 ease-out ${
          isMobileMenuOpen
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        <div className="mx-6 mt-4 bg-black/90 backdrop-blur-xl border border-white/15 rounded-2xl p-6 shadow-2xl">
          <div className="flex flex-col space-y-4">
            {["Services", "Process", "Team", "FAQ", "Contact"].map(
              (item, index) => (
                <button
                  key={item}
                  onClick={() => {
                    const sectionId =
                      item === "Services" ? "services" : item.toLowerCase();
                    const element = document.getElementById(sectionId);
                    if (element) {
                      element.scrollIntoView({ behavior: "smooth" });
                    }
                    setIsMobileMenuOpen(false);
                  }}
                  className="relative group text-gray-300 hover:text-white transition-all duration-300 text-lg font-medium py-3 px-4 rounded-xl hover:bg-white/5 w-full text-left"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="flex items-center justify-between">
                    <span>{item}</span>
                    <svg
                      className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                  <div className="absolute bottom-0 left-4 right-4 h-px bg-gradient-to-r from-transparent via-sky-400/30 to-transparent"></div>
                </button>
              )
            )}

            <div className="pt-6 border-t border-white/10">
              <a
                href="https://calendly.com/horizon-studio/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full relative group px-6 py-4 bg-gradient-to-br from-sky-500 via-sky-600 to-cyan-600 hover:from-sky-400 hover:via-sky-500 hover:to-cyan-500 text-white rounded-2xl font-bold transition-all duration-300 text-base shadow-xl hover:shadow-2xl hover:shadow-sky-500/30 hover:scale-[1.02] active:scale-[0.98] inline-block"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {/* Shine effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform -skew-x-12 group-hover:animate-pulse"></div>

                {/* Glow effect */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-sky-400/50 to-cyan-400/50 blur-sm opacity-0 group-hover:opacity-100 transition-all duration-300 -z-10"></div>

                <span className="relative z-10 flex items-center justify-center space-x-3">
                  <div className="relative">
                    <svg
                      className="w-5 h-5 transition-all duration-300 group-hover:scale-110 group-hover:rotate-12"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.5}
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                    {/* Icon glow */}
                    <div className="absolute inset-0 bg-white/30 rounded-full blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <span className="font-bold tracking-wide">
                    Book a Meeting
                  </span>
                  <svg
                    className="w-4 h-4 transition-all duration-300 group-hover:translate-x-1 opacity-70 group-hover:opacity-100"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.5}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </span>

                {/* Bottom highlight */}
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </a>

              {/* Additional CTA text */}
              <p className="text-center text-xs text-gray-400 mt-3 px-2">
                Let&apos;s discuss your next project
              </p>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
