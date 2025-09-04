"use client";

import { useState, useEffect } from "react";

export default function ScrollNavbar() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [isScrolling, setIsScrolling] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const servicesSection = document.getElementById("services");

      if (servicesSection) {
        const rect = servicesSection.getBoundingClientRect();
        const isInView = rect.top <= window.innerHeight * 0.5;
        setIsVisible(isInView);
      }

      if (!isScrolling) {
        const sections = ["services", "process", "team", "faq", "contact"];

        for (const sectionId of sections) {
          const section = document.getElementById(sectionId);
          if (section) {
            const rect = section.getBoundingClientRect();
            if (
              rect.top <= window.innerHeight * 0.3 &&
              rect.bottom >= window.innerHeight * 0.3
            ) {
              setActiveSection(sectionId);
              break;
            }
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Check initial state

    return () => window.removeEventListener("scroll", handleScroll);
  }, [isScrolling]);

  useEffect(() => {
    if (activeSection) {
      const activeLink = document.querySelector(
        `[data-section="${activeSection}"]`
      ) as HTMLElement;
      const indicator = document.querySelector(
        ".scroll-indicator"
      ) as HTMLElement;
      const flexContainer = document.querySelector(
        ".nav-container .flex"
      ) as HTMLElement;

      if (activeLink && indicator && flexContainer) {
        const linkRect = activeLink.getBoundingClientRect();
        const flexRect = flexContainer.getBoundingClientRect();
        // Calculate position relative to flex container
        const left = linkRect.left - flexRect.left;
        indicator.style.left = `${left}px`;
        indicator.style.width = `${linkRect.width}px`;
        indicator.style.opacity = "1";
        indicator.style.boxShadow = "0 0 10px rgba(56, 189, 248, 0.2)";
      }
    } else {
      const indicator = document.querySelector(
        ".scroll-indicator"
      ) as HTMLElement;
      if (indicator) {
        indicator.style.opacity = "0";
        indicator.style.boxShadow = "none";
      }
    }
  }, [activeSection]);

  useEffect(() => {
    // Reset all gradient texts first
    const allGradientTexts = document.querySelectorAll(
      ".scroll-navbar .gradient-text"
    );
    allGradientTexts.forEach((text) => {
      (text as HTMLElement).style.opacity = "0";
    });

    // Show gradient text for active section
    if (activeSection) {
      const activeLink = document.querySelector(
        `[data-section="${activeSection}"] .gradient-text`
      ) as HTMLElement;
      if (activeLink) {
        activeLink.style.opacity = "1";
      }
    }
  }, [activeSection]);

  const handleMouseEnter = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const flexContainer = e.currentTarget.parentElement;
    const indicator = flexContainer?.querySelector(
      ".scroll-indicator"
    ) as HTMLElement;
    const gradientText = e.currentTarget.querySelector(
      ".gradient-text"
    ) as HTMLElement;

    if (indicator && flexContainer) {
      const rect = e.currentTarget.getBoundingClientRect();
      const flexRect = flexContainer.getBoundingClientRect();
      const left = rect.left - flexRect.left;

      indicator.style.left = `${left}px`;
      indicator.style.width = `${rect.width}px`;
      indicator.style.opacity = "1";
      indicator.style.boxShadow = "0 0 10px rgba(56, 189, 248, 0.2)";

      if (gradientText) {
        gradientText.style.opacity = "1";
      }
    }
  };

  const handleMouseLeaveLink = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const gradientText = e.currentTarget.querySelector(
      ".gradient-text"
    ) as HTMLElement;
    const sectionName = e.currentTarget.getAttribute("data-section");

    // Hide gradient text for this link, unless it's the active section
    if (gradientText) {
      if (activeSection === sectionName) {
        gradientText.style.opacity = "1"; // Keep visible if active
      } else {
        gradientText.style.opacity = "0";
      }
    }
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    // When leaving the container, return to active section position
    if (activeSection) {
      const activeLink = document.querySelector(
        `[data-section="${activeSection}"]`
      ) as HTMLElement;
      const indicator = document.querySelector(
        ".scroll-indicator"
      ) as HTMLElement;
      const flexContainer = document.querySelector(
        ".nav-container .flex"
      ) as HTMLElement;

      if (activeLink && indicator && flexContainer) {
        const linkRect = activeLink.getBoundingClientRect();
        const flexRect = flexContainer.getBoundingClientRect();
        // Calculate position relative to flex container
        const left = linkRect.left - flexRect.left;
        indicator.style.left = `${left}px`;
        indicator.style.width = `${linkRect.width}px`;
        indicator.style.opacity = "1";
        indicator.style.boxShadow = "0 0 10px rgba(56, 189, 248, 0.2)";
      }
    } else {
      const indicator = e.currentTarget.querySelector(
        ".scroll-indicator"
      ) as HTMLElement;

      if (indicator) {
        indicator.style.opacity = "0";
        indicator.style.boxShadow = "none";
      }
    }
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      // Set scrolling state and target section
      setIsScrolling(true);
      setActiveSection(sectionId);

      element.scrollIntoView({ behavior: "smooth" });

      // Reset scrolling state after scroll completes
      setTimeout(() => {
        setIsScrolling(false);
      }, 1000); // Adjust timing based on scroll duration
    }
  };

  return (
    <nav
      className={`scroll-navbar fixed top-0 left-0 right-0 z-40 transition-all duration-700 ${
        isVisible
          ? "translate-y-0 opacity-100"
          : "-translate-y-full opacity-0 pointer-events-none"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 py-4 sm:py-6">
        <div className="flex items-center justify-center">
          {/* Navigation bar */}
          <div className="relative bg-black/70 backdrop-blur-xl border border-white/15 rounded-full px-2 sm:px-4 py-1.5 sm:py-2 nav-container max-w-full overflow-hidden">
            <div
              className="flex items-center space-x-1 sm:space-x-2 relative"
              onMouseLeave={handleMouseLeave}
            >
              {/* Selection indicator */}
              <div className="scroll-indicator absolute top-1 bottom-1 bg-white/5 border border-sky-200/40 rounded-full transition-all duration-300 ease-out opacity-0 pointer-events-none"></div>

              {/* Logo */}
              <div className="hidden md:flex items-center px-2">
                <div className="relative w-6 h-6 bg-white border-2 border-white rounded-sm cursor-pointer flex items-center justify-center">
                  <span className="text-black font-bold text-xs tracking-tight">
                    HO
                  </span>
                  <div className="absolute top-0.5 left-0.5 w-1.5 h-0.5 bg-black"></div>
                  <div className="absolute bottom-0.5 right-0.5 w-1.5 h-0.5 bg-black"></div>
                </div>
              </div>

              {/* Navigation links */}
              {["Services", "Process", "Team", "FAQ", "Contact"].map((item) => (
                <a
                  key={item}
                  data-section={item.toLowerCase()}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="relative px-2 sm:px-4 py-1.5 sm:py-2 text-gray-400 transition-all duration-300 text-xs sm:text-sm font-medium cursor-pointer rounded-full group"
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeaveLink}
                >
                  <div className="relative z-10">
                    <span className="text-gray-400 transition-colors duration-300">
                      {item}
                    </span>
                    <span className="gradient-text absolute inset-0 bg-gradient-to-r from-white to-sky-300 bg-clip-text text-transparent transition-opacity duration-300 ease-out opacity-0">
                      {item}
                    </span>
                  </div>
                </a>
              ))}

              {/* CTA */}
              <div className="hidden md:block pl-2">
                <a
                  href="https://calendly.com/horizon-studio/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative group px-4 py-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 hover:border-white/30 text-white rounded-full font-medium transition-all duration-300 text-sm inline-block"
                >
                  <span className="relative z-10">Book Meeting</span>
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-sky-400/20 to-cyan-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm"></div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
