"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Itachi from "@/assets/itachi.jpg";
import Mantrax from "@/assets/mantrax.jpg";
import Yazh from "@/assets/yazh.jpg";
import Keneki from "@/assets/keneki.jpg";

export default function Team() {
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

    const element = document.getElementById("team");
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  const teamMembers = [
    {
      name: "Itachi",
      role: "Co-founder",
      avatar: Itachi,
      twitter: "ItachiCryptoo",
      telegram: "ItachiCryptoo",
    },
    {
      name: "Keneki",
      role: "Co-founder",
      avatar: Keneki,
      twitter: "KenekiCrypto",
      telegram: "keneki_tg",
    },
    {
      name: "Mantrax",
      role: "Co-founder",
      avatar: Mantrax,
      twitter: "0xMantrax",
      telegram: "OxMantrax",
    },
    {
      name: "Yazh",
      role: "Co-founder",
      avatar: Yazh,
      twitter: "0xYazhu",
      telegram: "Yazh_Dev",
    },
  ];

  return (
    <section
      id="team"
      className="relative min-h-screen flex items-center justify-center overflow-hidden py-16 md:py-24 lg:py-32"
      style={{ backgroundColor: "#050505" }}
    >
      {/* Content */}
      <div className="relative z-10 px-4 sm:px-6 md:px-8 max-w-[95%] sm:max-w-[90%] mx-auto w-full">
        {/* Main heading */}
        <div
          className={`text-left mb-16 sm:mb-20 md:mb-24 lg:mb-28 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-7xl 2xl:text-8xl font-bold mb-4 sm:mb-6 tracking-tight">
            <span
              style={{
                backgroundImage:
                  "linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(112, 190, 250) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Meet Our Team
            </span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg md:text-xl max-w-3xl leading-relaxed">
            The creative minds behind Horizon Studio.
          </p>
        </div>

        {/* Team Members Container */}
        <div className="relative">
          {/* Team Members */}
          <div
            className={`grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 md:gap-x-8 md:gap-y-8 lg:gap-x-10 lg:gap-y-10 transition-all duration-1000 delay-300 relative z-10 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            {teamMembers.map((member, index) => {
              const isEven = index % 2 === 0;
              const offsetClass = isEven
                ? "md:translate-y-8 lg:translate-y-12"
                : "md:-translate-y-8 lg:-translate-y-12";

              return (
                <div
                  key={member.name}
                  className={`group flex flex-col items-center text-center w-full relative transition-all duration-800 ${offsetClass} ${
                    isVisible
                      ? "translate-y-0 opacity-100"
                      : "translate-y-8 opacity-0"
                  }`}
                  style={{
                    transitionDelay: `${400 + index * 150}ms`,
                  }}
                >
                  {/* Avatar */}
                  <div className="relative mb-4 sm:mb-6">
                    <div className="w-28 sm:w-32 md:w-36 h-28 sm:h-32 md:h-36 rounded-full overflow-hidden ring-2 ring-white/20 group-hover:ring-white/40 transition-all duration-500">
                      <Image
                        src={member.avatar}
                        alt={member.name}
                        width={144}
                        height={144}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.style.display = "none";
                          const fallback =
                            target.nextElementSibling as HTMLElement;
                          if (fallback) fallback.style.display = "flex";
                        }}
                      />
                      <div className="w-full h-full bg-gradient-to-br from-gray-600 to-gray-800 items-center justify-center text-white font-bold text-2xl hidden">
                        {member.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </div>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="space-y-2">
                    {/* Name */}
                    <h3 className="text-2xl font-bold text-white group-hover:text-gray-200 transition-colors duration-300">
                      {member.name}
                    </h3>

                    {/* Role */}
                    <p className="text-gray-400 text-base font-medium">
                      {member.role}
                    </p>

                    {/* Social Links */}
                    <div className="flex gap-3 justify-center pt-4">
                      <a
                        href={`https://twitter.com/${member.twitter}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 bg-white/5 hover:bg-sky-500/10 border border-white/10 hover:border-sky-400/30 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 hover:-translate-y-1"
                      >
                        <svg
                          className="w-4 h-4 text-gray-400 hover:text-sky-400 transition-colors duration-300"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                        </svg>
                      </a>
                      <a
                        href={`https://t.me/${member.telegram}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 bg-white/5 hover:bg-cyan-500/10 border border-white/10 hover:border-cyan-400/30 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 hover:-translate-y-1"
                      >
                        <svg
                          className="w-4 h-4 text-gray-400 hover:text-cyan-400 transition-colors duration-300"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
