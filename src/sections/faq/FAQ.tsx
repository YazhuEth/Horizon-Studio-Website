"use client";

import { useState, useEffect } from "react";
import { FAQItem } from "./components/FAQItem";
import { FAQ_ITEMS } from "./data";

export default function FAQ() {
  const [isVisible, setIsVisible] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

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

    const element = document.getElementById("faq");
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const halfLength = Math.ceil(FAQ_ITEMS.length / 2);

  return (
    <section
      id="faq"
      className="relative min-h-screen flex items-center justify-center overflow-hidden py-16 md:py-24 lg:py-32"
      style={{ backgroundColor: "#050505" }}
    >
      {/* Background with animated circles */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 blur-3xl">
          {[
            {
              size: "32 sm:w-40 md:w-48",
              color: "sky-300/25",
              position: { bottom: "20%", right: "20%" },
              delay: 3,
            },
            {
              size: "36 sm:w-44 md:w-56",
              color: "sky-300/20",
              position: { top: "60%", left: "70%" },
              delay: 6,
            },
            {
              size: "28 sm:w-32 md:w-40",
              color: "gray-900/40",
              position: { top: "30%", right: "10%" },
              delay: 2,
            },
            {
              size: "36 sm:w-44 md:w-52",
              color: "gray-800/30",
              position: { bottom: "15%", left: "10%" },
              delay: 5,
            },
          ].map((circle, i) => (
            <div
              key={i}
              className={`absolute w-${circle.size} h-${circle.size} bg-${circle.color} rounded-full`}
              style={{
                animation: `float-light-${i + 1} ${
                  8 + i * 2
                }s ease-in-out infinite`,
                animationDelay: `${circle.delay}s`,
                ...circle.position,
              }}
            />
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes float-light-1 {
          0%,
          100% {
            transform: translate(0, 0) scale(1);
          }
          50% {
            transform: translate(30px, -20px) scale(1.1);
          }
        }
        @keyframes float-light-2 {
          0%,
          100% {
            transform: translate(0, 0) scale(1);
          }
          50% {
            transform: translate(-25px, 35px) scale(0.9);
          }
        }
        @keyframes float-light-3 {
          0%,
          100% {
            transform: translate(0, 0) scale(1);
          }
          50% {
            transform: translate(40px, -25px) scale(1.08);
          }
        }
        @keyframes float-light-4 {
          0%,
          100% {
            transform: translate(0, 0) scale(1);
          }
          50% {
            transform: translate(-30px, 25px) scale(1.1);
          }
        }
      `}</style>

      {/* Content */}
      <div className="relative z-10 px-4 sm:px-6 md:px-8 max-w-[95%] sm:max-w-[90%] mx-auto w-full">
        {/* Title */}
        <div
          className={`text-left mb-12 sm:mb-16 md:mb-20 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-7xl 2xl:text-8xl font-bold mb-4 sm:mb-6 tracking-tight">
            <span className="bg-gradient-to-r from-white via-sky-100 to-sky-300 bg-clip-text text-transparent">
              Answers
            </span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg md:text-xl max-w-3xl leading-relaxed">
            We&apos;ve gone ahead and answered some of the questions you might
            have.
          </p>
        </div>

        {/* FAQ Items */}
        <div
          className={`transition-all duration-1000 delay-300 min-h-[600px] ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* Mobile: Single column */}
          <div className="md:hidden space-y-3 sm:space-y-4">
            {FAQ_ITEMS.map((faq, index) => (
              <FAQItem
                key={index}
                question={faq.question}
                answer={faq.answer}
                isOpen={openIndex === index}
                onToggle={() => toggleFAQ(index)}
                delay={400 + index * 100}
                isVisible={isVisible}
              />
            ))}
          </div>

          {/* Desktop: Two columns */}
          <div className="hidden md:flex gap-4 sm:gap-6 md:gap-8">
            {/* Left Column */}
            <div className="flex-1 space-y-3 sm:space-y-4">
              {FAQ_ITEMS.slice(0, halfLength).map((faq, index) => (
                <FAQItem
                  key={index}
                  question={faq.question}
                  answer={faq.answer}
                  isOpen={openIndex === index}
                  onToggle={() => toggleFAQ(index)}
                  delay={400 + index * 100}
                  isVisible={isVisible}
                />
              ))}
            </div>

            {/* Right Column */}
            <div className="flex-1 space-y-3 sm:space-y-4">
              {FAQ_ITEMS.slice(halfLength).map((faq, index) => {
                const actualIndex = index + halfLength;
                return (
                  <FAQItem
                    key={actualIndex}
                    question={faq.question}
                    answer={faq.answer}
                    isOpen={openIndex === actualIndex}
                    onToggle={() => toggleFAQ(actualIndex)}
                    delay={700 + index * 100}
                    isVisible={isVisible}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
