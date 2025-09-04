"use client";

import { useState, useEffect } from "react";

export default function Process() {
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

    const element = document.getElementById("process");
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
      id="process"
      className="relative min-h-screen flex items-center justify-center overflow-hidden py-16 md:py-20 lg:py-24"
      style={{ backgroundColor: "#050505" }}
    >
      {/* Subtle background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-1/5 w-40 h-40 bg-purple-400/10 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-1/4 left-1/5 w-36 h-36 bg-blue-400/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "2s" }}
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
          <h2 className="font-inter text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-semibold mb-8 sm:mb-10 md:mb-12 leading-[1.1] tracking-[-0.04em] ml-0">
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
              The process
            </span>
          </h2>
        </div>

        {/* Process Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
          {[
            {
              step: "01",
              title: "Discovery",
              description:
                "We start by understanding your business needs, target audience, and technical requirements to design the perfect solution.",
              color: "blue",
              mockup: (
                <div className="relative bg-gradient-to-br from-gray-900/90 via-gray-800/80 to-gray-900/90 rounded-2xl p-6 border border-gray-600/30 backdrop-blur-sm overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-400/50 to-transparent"></div>
                  <div className="space-y-5">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/25">
                        <div className="w-4 h-4 rounded-lg bg-white/90"></div>
                      </div>
                      <div className="text-base font-medium text-gray-200">
                        Project Brief
                      </div>
                      <div className="ml-auto w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="h-16 bg-gradient-to-br from-blue-500/15 to-blue-600/25 rounded-xl border border-blue-500/20 flex items-center justify-center">
                        <div className="text-xs font-medium text-blue-300">
                          Requirements
                        </div>
                      </div>
                      <div className="h-16 bg-gradient-to-br from-cyan-500/15 to-cyan-600/25 rounded-xl border border-cyan-500/20 flex items-center justify-center">
                        <div className="text-xs font-medium text-cyan-300">
                          Tech Stack
                        </div>
                      </div>
                    </div>

                    <div className="bg-gray-800/60 rounded-xl px-4 py-3 border border-gray-700/40">
                      <div className="text-sm text-gray-200 mb-1">
                        Project Scope
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-full bg-gray-700 rounded-full h-2">
                          <div
                            className="bg-gradient-to-r from-blue-400 to-cyan-400 h-2 rounded-full"
                            style={{ width: "65%" }}
                          ></div>
                        </div>
                        <span className="text-xs text-blue-300 font-mono">
                          65%
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ),
            },
            {
              step: "02",
              title: "Design & Architecture",
              description:
                "We create detailed wireframes, user flows, and technical architecture to ensure your solution is scalable and user-friendly.",
              color: "purple",
              mockup: (
                <div className="relative bg-gradient-to-br from-gray-900/90 via-gray-800/80 to-gray-900/90 rounded-2xl p-6 border border-gray-600/30 backdrop-blur-sm overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-400/50 to-transparent"></div>
                  <div className="space-y-5">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-white text-sm font-bold shadow-lg shadow-purple-500/25">
                        UX
                      </div>
                      <div className="text-base font-medium text-gray-200">
                        Design System
                      </div>
                      <div className="ml-auto flex gap-1">
                        <div className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-bounce"></div>
                        <div
                          className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-bounce"
                          style={{ animationDelay: "0.1s" }}
                        ></div>
                        <div
                          className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-bounce"
                          style={{ animationDelay: "0.2s" }}
                        ></div>
                      </div>
                    </div>

                    <div className="bg-gray-900/60 rounded-xl p-4 border border-gray-700/40 font-mono text-sm">
                      <div className="text-green-400">$ npm run build</div>
                      <div className="text-gray-400 mt-1">✓ Compiling...</div>
                      <div className="text-gray-400">✓ Testing...</div>
                      <div className="text-purple-300">✓ Deploying...</div>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">Progress</span>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
                        <span className="text-purple-400 font-medium">
                          Building
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ),
            },
            {
              step: "03",
              title: "Develop & Deploy",
              description:
                "Our expert developers build your solution using cutting-edge technologies, then deploy it with comprehensive testing and optimization.",
              color: "green",
              mockup: (
                <div className="relative bg-gradient-to-br from-gray-900/90 via-gray-800/80 to-gray-900/90 rounded-2xl p-6 border border-gray-600/30 backdrop-blur-sm overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent"></div>
                  <div className="space-y-5">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/25">
                        <div className="w-4 h-4 rounded-lg bg-white/90"></div>
                      </div>
                      <div className="text-base font-medium text-gray-200">
                        Monitoring System
                      </div>
                      <div className="ml-auto w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                    </div>

                    <div className="space-y-3">
                      <div className="bg-gray-800/60 rounded-xl px-4 py-3 border border-emerald-500/20">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-200">
                            Code Coverage
                          </span>
                          <span className="text-emerald-400 font-bold">
                            98%
                          </span>
                        </div>
                      </div>
                      <div className="bg-gray-800/60 rounded-xl px-4 py-3 border border-blue-500/20">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-200">
                            Performance Score
                          </span>
                          <span className="text-blue-400 font-bold">
                            95/100
                          </span>
                        </div>
                      </div>
                      <div className="bg-gray-800/60 rounded-xl px-4 py-3 border border-orange-500/20">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-200">
                            Load Time
                          </span>
                          <span className="text-orange-400 font-bold">
                            0.8s
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">Deploy Status</span>
                      <div className="flex items-center gap-2">
                        <span className="text-emerald-400 font-medium">
                          Live
                        </span>
                        <div className="w-3 h-3 text-emerald-400">●</div>
                      </div>
                    </div>
                  </div>
                </div>
              ),
            },
          ].map((process, index) => (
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
                <div className="mb-6 sm:mb-8">{process.mockup}</div>

                <div className="mb-3 sm:mb-4">
                  <span
                    className={`text-4xl sm:text-5xl lg:text-6xl font-bold ${
                      process.color === "blue"
                        ? "text-blue-400"
                        : process.color === "purple"
                        ? "text-purple-400"
                        : "text-emerald-400"
                    } opacity-20 font-mono`}
                  >
                    {process.step}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4 sm:mb-6 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300 group-hover:bg-clip-text transition-all duration-500">
                  {process.title}
                </h3>

                <p className="text-gray-300 text-sm sm:text-base leading-relaxed group-hover:text-gray-200 transition-colors duration-300">
                  {process.description}
                </p>

                <div className="mt-6 flex items-center gap-2 text-xs text-gray-500 group-hover:text-gray-400 transition-colors duration-300">
                  <div
                    className={`w-1.5 h-1.5 rounded-full ${
                      process.color === "blue"
                        ? "bg-blue-400"
                        : process.color === "purple"
                        ? "bg-purple-400"
                        : "bg-emerald-400"
                    } group-hover:animate-pulse`}
                  ></div>
                  <span>Step {process.step}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
