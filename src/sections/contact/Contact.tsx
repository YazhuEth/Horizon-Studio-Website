"use client";

import { useState, useEffect, useRef } from "react";
import { ContactForm } from "./components/ContactForm";
import type { ContactFormData, FormStatus } from "@/types/contact";
import type { ContactFormRef } from "./components/ContactForm";

export default function Contact() {
  const formRef = useRef<ContactFormRef>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [formStatus, setFormStatus] = useState<FormStatus>({
    isSubmitting: false,
    status: "idle",
    errorMessage: "",
  });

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

    const element = document.getElementById("contact");
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  const handleSubmit = async (data: ContactFormData) => {
    setFormStatus({ isSubmitting: true, status: "idle", errorMessage: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (result.success) {
        setFormStatus({
          isSubmitting: false,
          status: "success",
          errorMessage: "",
        });
        // Reset form on success
        if (formRef.current?.resetForm) {
          formRef.current.resetForm();
        }
        setTimeout(() => {
          setFormStatus({
            isSubmitting: false,
            status: "idle",
            errorMessage: "",
          });
        }, 5000);
      } else {
        throw new Error(result.error || "Error sending message");
      }
    } catch (error) {
      console.error("Error sending message:", error);
      const errorMessage =
        error instanceof Error ? error.message : "Error sending message";
      setFormStatus({ isSubmitting: false, status: "error", errorMessage });

      setTimeout(() => {
        setFormStatus({
          isSubmitting: false,
          status: "idle",
          errorMessage: "",
        });
      }, 5000);
    }
  };

  return (
    <section
      id="contact"
      className="relative min-h-screen flex items-center justify-center overflow-hidden py-16 md:py-24 lg:py-32"
    >
      {/* Background effects (HALO EFFECT) */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="w-[300px] sm:w-[400px] md:w-[600px] h-[100px] sm:h-[150px] md:h-[200px] bg-sky-300/8 blur-3xl rounded-full"></div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 px-4 sm:px-6 md:px-8 max-w-[95%] sm:max-w-[90%] mx-auto w-full">
        {/* Main heading */}
        <div
          className={`text-center mb-12 sm:mb-16 md:mb-20 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-7xl 2xl:text-8xl font-bold mb-4 sm:mb-6 tracking-tight">
            <span className="bg-gradient-to-r from-white via-sky-100 to-sky-300 bg-clip-text text-transparent">
              Let&apos;s Talk
            </span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg md:text-xl max-w-3xl leading-relaxed mx-auto">
            Ready to bring your project to life? Get in touch with our team of
            Web3 experts.
          </p>
        </div>

        {/* Contact Form */}
        <div
          className={`max-w-4xl mx-auto transition-all duration-1000 delay-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <ContactForm
            ref={formRef}
            onSubmit={handleSubmit}
            status={formStatus}
          />
        </div>
      </div>
    </section>
  );
}
