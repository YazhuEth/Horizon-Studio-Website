"use client";

import { useState, useEffect } from "react";

export default function NextSection() {
  const [isVisible, setIsVisible] = useState(false);

  const scrollToContact = () => {
    const contactElement = document.getElementById("contact");
    if (contactElement) {
      contactElement.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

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

    const element = document.getElementById("next-section");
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
      id="next-section"
      className="relative flex items-center justify-center overflow-hidden py-32 md:py-48 lg:py-64 xl:py-80"
      style={{ backgroundColor: "#050505" }}
    >
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="relative">
          <div className="absolute inset-0 bg-sky-400 blur-3xl rounded-full transform scale-110 opacity-5"></div>
          <h1 className="relative font-inter text-[6rem] sm:text-[8rem] md:text-[12rem] lg:text-[16rem] xl:text-[20rem] 2xl:text-[22rem] font-bold text-white/3 leading-[0.8] tracking-[-0.05em] select-none">
            HORIZON
          </h1>
        </div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-[90%] mx-auto flex flex-col items-center justify-center">
        <div
          className={`transition-all duration-1200 delay-300 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-16 opacity-0"
          } -mt-4`}
        >
          <h2 className="font-inter text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-light mb-0 leading-[1.1] tracking-[-0.02em] max-w-5xl mx-auto">
            <div
              style={{
                backgroundImage:
                  "linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(112, 190, 250) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              We&apos;re <span className="font-medium">HORIZON</span>, we bring
            </div>
            <div
              style={{
                backgroundImage:
                  "linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(112, 190, 250) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              your Web3 projects to life.
            </div>
          </h2>
        </div>

        <div
          className={`transition-all duration-1200 delay-500 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-16 opacity-0"
          } mt-6 sm:mt-8`}
        >
          <button
            onClick={scrollToContact}
            className="px-6 py-2.5 sm:px-8 sm:py-3 bg-white/8 hover:bg-white/12 backdrop-blur-sm border border-white/20 hover:border-white/30 text-white rounded-xl font-medium transition-all duration-300 text-sm sm:text-base hover:scale-[1.02] hover:shadow-lg hover:shadow-white/10"
          >
            Get in touch
          </button>
        </div>
      </div>
    </section>
  );
}
