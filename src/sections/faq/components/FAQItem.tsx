"use client";

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
  delay: number;
  isVisible: boolean;
}

export function FAQItem({
  question,
  answer,
  isOpen,
  onToggle,
  delay,
  isVisible,
}: FAQItemProps) {
  return (
    <div
      className={`group relative bg-white/[0.02] backdrop-blur-sm border border-white/[0.08] rounded-2xl overflow-hidden hover:border-white/20 transition-all duration-500 ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <button
        onClick={onToggle}
        className="w-full px-4 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between hover:bg-white/[0.02] transition-all duration-300"
      >
        <h3 className="text-sm sm:text-base md:text-lg font-semibold text-white group-hover:text-sky-200 transition-colors duration-300 pr-3 sm:pr-4">
          {question}
        </h3>
        <div
          className={`transition-transform duration-300 flex-shrink-0 ${
            isOpen ? "rotate-45" : ""
          }`}
        >
          <div className="w-6 h-6 sm:w-7 sm:h-7 bg-gradient-to-r from-white/10 to-sky-400/20 p-px rounded-lg transition-all duration-300">
            <div className="w-full h-full bg-gray-800/80 rounded-lg flex items-center justify-center">
              <svg
                className="w-3 h-3 sm:w-4 sm:h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                  className="text-white group-hover:text-sky-200 transition-colors duration-300"
                />
              </svg>
            </div>
          </div>
        </div>
      </button>

      <div
        className={`overflow-hidden transition-all duration-500 ease-in-out ${
          isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-4 sm:px-6 pb-4 sm:pb-5">
          <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-4"></div>
          <p className="text-gray-300 leading-relaxed text-xs sm:text-sm md:text-base">
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
}
