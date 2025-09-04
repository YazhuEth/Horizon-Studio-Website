"use client";

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <footer
      className="relative flex items-center justify-center overflow-hidden py-32"
      style={{ backgroundColor: "#050505" }}
    >
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/5 w-36 h-36 bg-sky-400/10 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-1/3 right-1/5 w-32 h-32 bg-cyan-400/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      {/* Footer content */}
      <div className="relative z-10 px-8 max-w-[90%] mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-2">
            <div className="mb-6">
              <h3 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
                <span
                  style={{
                    backgroundImage:
                      "linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(112, 190, 250) 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  Horizon Studio
                </span>
              </h3>
              <p className="text-gray-400 text-xl max-w-3xl leading-relaxed mb-6">
                Web3 development agency building the future of decentralized
                technology. Smart contracts, dApps, and custom tools built to
                perfection.
              </p>
              <div className="flex items-center gap-3">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="url(#mail-gradient)"
                  viewBox="0 0 24 24"
                >
                  <defs>
                    <linearGradient
                      id="mail-gradient"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="rgb(255, 255, 255)" />
                      <stop offset="100%" stopColor="rgb(112, 190, 250)" />
                    </linearGradient>
                  </defs>
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <a
                  href="mailto:contact@horizon-studio.dev"
                  className="text-gray-300 hover:text-white transition-colors duration-200"
                >
                  contact@horizon-studio.dev
                </a>
              </div>
            </div>
          </div>

          {/* Site navigation */}
          <div>
            <h4 className="font-semibold mb-6">
              <span
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(112, 190, 250) 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Quick Links
              </span>
            </h4>
            <ul className="space-y-4">
              <li>
                <button
                  onClick={() => scrollToSection("hero")}
                  className="text-gray-400 hover:text-white transition-colors duration-200 text-left"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("services")}
                  className="text-gray-400 hover:text-white transition-colors duration-200 text-left"
                >
                  What We Do
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("process")}
                  className="text-gray-400 hover:text-white transition-colors duration-200 text-left"
                >
                  Our Process
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("team")}
                  className="text-gray-400 hover:text-white transition-colors duration-200 text-left"
                >
                  Team
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="text-gray-400 hover:text-white transition-colors duration-200 text-left"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Social links */}
          <div>
            <h4 className="font-semibold mb-6">
              <span
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(112, 190, 250) 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Follow Us
              </span>
            </h4>
            <div className="space-y-4">
              {/* X link */}
              <a
                href="https://twitter.com/HorizonStdio"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-400 hover:text-sky-300 transition-colors duration-200 group"
              >
                <div className="flex items-center justify-center w-10 h-10 bg-white/5 hover:bg-sky-500/20 border border-white/10 hover:border-sky-400/40 rounded-full transition-all duration-300 group-hover:scale-110">
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </div>
                <span>@HorizonStdio</span>
              </a>
            </div>
          </div>
        </div>

        {/* Footer bottom */}
        <div className="mt-16 pt-8 border-t border-white/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            © 2025 Horizon Studio. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm">
            <a
              href="/privacy"
              className="text-gray-400 hover:text-white transition-colors duration-200"
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              className="text-gray-400 hover:text-white transition-colors duration-200"
            >
              Terms of Service
            </a>
            {/* Back to Top Button */}
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="group flex items-center justify-center w-10 h-10 bg-white/5 hover:bg-sky-500/20 border border-white/10 hover:border-sky-400/40 rounded-full transition-all duration-300 hover:scale-110"
              aria-label="Back to top"
            >
              <svg
                className="w-4 h-4 text-gray-400 group-hover:text-sky-300 transition-colors duration-200"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 10l7-7m0 0l7 7m-7-7v18"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
