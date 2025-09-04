"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function PrivacyPolicy() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/5 w-96 h-96 bg-sky-400/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 right-1/5 w-80 h-80 bg-cyan-400/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10">
        {/* Back Button */}
        <div className="absolute top-8 left-8">
          <Link
            href="/"
            className="inline-flex items-center space-x-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full px-5 py-2.5 transition-all duration-300"
          >
            <svg
              className="w-5 h-5 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            <span className="text-white text-sm font-medium">Back</span>
          </Link>
        </div>

        {/* Header */}
        <div className="container mx-auto px-6 py-20">
          <div
            className={`transition-all duration-1000 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-center">
              <span
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(112, 190, 250) 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Privacy Policy
              </span>
            </h1>
            <p className="text-gray-400 text-center text-lg mb-8">
              Last updated: August 2025
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="container mx-auto px-6 pb-20">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 md:p-12">
              <div className="prose prose-invert prose-lg max-w-none">
                <h2 className="text-2xl font-bold text-white mb-6">
                  Introduction
                </h2>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  At Horizon Studio, we respect your privacy. This Privacy
                  Policy explains how we handle the minimal information you
                  provide when contacting us.
                </p>

                <h2 className="text-2xl font-bold text-white mb-6 mt-12">
                  Information We Collect
                </h2>
                <p className="text-gray-300 mb-4 leading-relaxed">
                  We only collect information when you voluntarily contact us
                  through our contact form:
                </p>
                <ul className="text-gray-300 mb-6 space-y-2">
                  <li>• Your name</li>
                  <li>• Your email address</li>
                  <li>• Your message content</li>
                  <li>• Optional social media handle (if provided)</li>
                </ul>

                <p className="text-gray-300 mb-6 leading-relaxed">
                  We do not use cookies, tracking scripts, or collect any other
                  personal data when you visit our website.
                </p>

                <h2 className="text-2xl font-bold text-white mb-6 mt-12">
                  How We Use Your Information
                </h2>
                <p className="text-gray-300 mb-4 leading-relaxed">
                  We use the information from your contact form solely to:
                </p>
                <ul className="text-gray-300 mb-6 space-y-2">
                  <li>• Respond to your inquiry</li>
                  <li>• Discuss potential Web3 development projects</li>
                  <li>• Provide information about our services</li>
                </ul>

                <p className="text-gray-300 mb-6 leading-relaxed">
                  We do not use your information for marketing, analytics, or
                  any other purposes.
                </p>

                <h2 className="text-2xl font-bold text-white mb-6 mt-12">
                  Data Security
                </h2>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  We implement industry-standard security measures to protect
                  your personal information. This includes encryption, secure
                  data storage, and access controls. However, no method of
                  transmission over the internet is 100% secure, and we cannot
                  guarantee absolute security.
                </p>

                <h2 className="text-2xl font-bold text-white mb-6 mt-12">
                  Data Sharing
                </h2>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  We never sell, trade, or share your personal information with
                  third parties. Your contact form data is only accessible to
                  our team and is used exclusively to respond to your inquiry.
                </p>

                <h2 className="text-2xl font-bold text-white mb-6 mt-12">
                  Your Rights
                </h2>
                <p className="text-gray-300 mb-4 leading-relaxed">
                  You have the right to:
                </p>
                <ul className="text-gray-300 mb-6 space-y-2">
                  <li>• Access your personal information</li>
                  <li>• Correct inaccurate data</li>
                  <li>• Request deletion of your data</li>
                  <li>• Opt-out of marketing communications</li>
                  <li>• Data portability</li>
                </ul>

                <h2 className="text-2xl font-bold text-white mb-6 mt-12">
                  Changes to This Policy
                </h2>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  We may update this Privacy Policy periodically. We will notify
                  you of significant changes by posting the updated policy on
                  our website with a new effective date.
                </p>

                <h2 className="text-2xl font-bold text-white mb-6 mt-12">
                  Contact Us
                </h2>
                <p className="text-gray-300 mb-4 leading-relaxed">
                  If you have questions about this Privacy Policy or how we
                  handle your data, please contact us:
                </p>
                <div className="bg-white/5 border border-white/10 rounded-xl p-6 mt-6">
                  <p className="text-white font-medium">Horizon Studio</p>
                  <p className="text-gray-300 mt-2">
                    Email: contact@horizon-studio.dev
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
