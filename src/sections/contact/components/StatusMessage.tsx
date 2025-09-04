"use client";

import type { StatusMessageProps } from "@/types/contact";

export function StatusMessage({ type, title, message }: StatusMessageProps) {
  const colors = {
    success: {
      bg: "from-emerald-500/5 via-green-500/10 to-emerald-500/5",
      border: "border-emerald-400/20",
      glow: "from-emerald-500/10 to-green-500/10",
      icon: "from-emerald-400 to-green-400",
      shadow: "shadow-emerald-500/25",
      title: "text-emerald-300",
      text: "text-emerald-200/80",
    },
    error: {
      bg: "from-red-500/5 via-rose-500/10 to-red-500/5",
      border: "border-red-400/20",
      glow: "from-red-500/10 to-rose-500/10",
      icon: "from-red-400 to-rose-400",
      shadow: "shadow-red-500/25",
      title: "text-red-300",
      text: "text-red-200/80",
    },
  };

  const icons = {
    success: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2.5}
        d="M5 13l4 4L19 7"
      />
    ),
    error: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2.5}
        d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    ),
  };

  return (
    <div className="relative group">
      <div
        className={`relative p-6 bg-gradient-to-r ${colors[type].bg} backdrop-blur-sm border ${colors[type].border} rounded-2xl shadow-2xl overflow-hidden`}
      >
        {/* Background glow */}
        <div
          className={`absolute inset-0 bg-gradient-to-r ${colors[type].glow} blur-xl opacity-60`}
        ></div>

        {/* Content */}
        <div className="relative z-10 flex items-start gap-4">
          {/* Icon */}
          <div
            className={`flex-shrink-0 w-8 h-8 bg-gradient-to-r ${colors[type].icon} rounded-full flex items-center justify-center shadow-lg ${colors[type].shadow}`}
          >
            <svg
              className={`w-5 h-5 text-white ${
                type === "success" ? "animate-pulse" : ""
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {icons[type]}
            </svg>
          </div>

          {/* Message */}
          <div className="flex-1">
            <h4
              className={`${colors[type].title} font-semibold text-base mb-1`}
            >
              {title}
            </h4>
            <p className={`${colors[type].text} text-sm leading-relaxed`}>
              {message}
            </p>
          </div>
        </div>

        {/* Decorative elements */}
        <div
          className={`absolute top-2 right-2 w-2 h-2 ${
            type === "success" ? "bg-emerald-400/40" : "bg-red-400/40"
          } rounded-full animate-ping`}
        ></div>
        <div
          className={`absolute bottom-2 left-2 w-1 h-1 ${
            type === "success" ? "bg-green-300/60" : "bg-rose-300/60"
          } rounded-full animate-pulse`}
          style={{ animationDelay: type === "success" ? "1s" : "0.5s" }}
        ></div>
      </div>
    </div>
  );
}
