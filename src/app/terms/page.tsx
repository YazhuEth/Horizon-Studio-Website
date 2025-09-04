"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function TermsOfService() {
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
                Terms of Service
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
                  Agreement to Terms
                </h2>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  By accessing and using Horizon Studio&apos;s services, you
                  accept and agree to be bound by the terms and provision of
                  this agreement. If you do not agree to abide by the above,
                  please do not use this service.
                </p>

                <h2 className="text-2xl font-bold text-white mb-6 mt-12">
                  Services Description
                </h2>
                <p className="text-gray-300 mb-4 leading-relaxed">
                  Horizon Studio provides Web3 development services including
                  but not limited to:
                </p>
                <ul className="text-gray-300 mb-6 space-y-2">
                  <li>• Smart contract development and auditing</li>
                  <li>• Decentralized application (dApp) development</li>
                  <li>• Blockchain integration services</li>
                  <li>• Custom Web3 tools and solutions</li>
                  <li>• Technical consulting and support</li>
                </ul>

                <h2 className="text-2xl font-bold text-white mb-6 mt-12">
                  Client Responsibilities
                </h2>
                <h3 className="text-xl font-semibold text-sky-300 mb-4">
                  Project Requirements
                </h3>
                <p className="text-gray-300 mb-4 leading-relaxed">
                  Clients are responsible for:
                </p>
                <ul className="text-gray-300 mb-6 space-y-2">
                  <li>• Providing clear and accurate project requirements</li>
                  <li>• Timely communication and feedback</li>
                  <li>• Providing necessary access and resources</li>
                  <li>• Compliance with applicable laws and regulations</li>
                </ul>

                <h3 className="text-xl font-semibold text-sky-300 mb-4">
                  Payment Terms
                </h3>
                <p className="text-gray-300 mb-4 leading-relaxed">
                  Payment structures are flexible and tailored to each project:
                </p>
                <ul className="text-gray-300 mb-4 space-y-2">
                  <li>
                    • <strong>Milestone-based:</strong> Payments tied to project
                    deliverables and phases
                  </li>
                  <li>
                    • <strong>Upfront + completion:</strong> Partial payment to
                    start, balance upon delivery
                  </li>
                  <li>
                    • <strong>Monthly retainer:</strong> For ongoing development
                    and maintenance
                  </li>
                  <li>
                    • <strong>Full upfront:</strong> For smaller projects or
                    established clients
                  </li>
                </ul>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  Specific payment terms, schedules, and amounts will be clearly
                  defined in each project agreement. Late payments may incur
                  additional fees as specified in the contract.
                </p>

                <h2 className="text-2xl font-bold text-white mb-6 mt-12">
                  Intellectual Property
                </h2>
                <h3 className="text-xl font-semibold text-sky-300 mb-4">
                  Client IP
                </h3>
                <p className="text-gray-300 mb-4 leading-relaxed">
                  Clients retain ownership of their intellectual property,
                  including:
                </p>
                <ul className="text-gray-300 mb-6 space-y-2">
                  <li>• Business concepts and ideas</li>
                  <li>• Brand materials and content</li>
                  <li>• Proprietary data and information</li>
                </ul>

                <h3 className="text-xl font-semibold text-sky-300 mb-4">
                  Deliverables and Hosting
                </h3>
                <p className="text-gray-300 mb-4 leading-relaxed">
                  Ownership and hosting arrangements are flexible and can be
                  discussed based on project needs:
                </p>
                <ul className="text-gray-300 mb-4 space-y-2">
                  <li>
                    • <strong>Preferred approach:</strong> Horizon Studio hosts
                    and maintains solutions on our secure, quality
                    infrastructure
                  </li>
                  <li>
                    • <strong>Benefits:</strong> Continuous monitoring, security
                    updates, bug fixes, and performance improvements
                  </li>
                  <li>
                    • <strong>Alternative:</strong> Full code ownership and
                    self-hosting can be arranged upon request
                  </li>
                </ul>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  Our hosting approach ensures long-term reliability, security,
                  and allows us to provide ongoing support and improvements.
                  However, we remain flexible to accommodate specific client
                  requirements. Horizon Studio retains rights to general
                  methodologies, techniques, and know-how developed during
                  projects.
                </p>

                <h2 className="text-2xl font-bold text-white mb-6 mt-12">
                  Warranties and Disclaimers
                </h2>
                <h3 className="text-xl font-semibold text-sky-300 mb-4">
                  Service Quality
                </h3>
                <p className="text-gray-300 mb-4 leading-relaxed">
                  We warrant that our services will be performed in a
                  professional manner consistent with industry standards.
                  However, we make no warranties regarding:
                </p>
                <ul className="text-gray-300 mb-6 space-y-2">
                  <li>• Blockchain network performance or availability</li>
                  <li>• Third-party service integrations</li>
                  <li>• Market conditions or regulatory changes</li>
                  <li>• Investment outcomes or financial returns</li>
                </ul>

                <h3 className="text-xl font-semibold text-sky-300 mb-4">
                  Blockchain Risks
                </h3>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  Clients acknowledge the inherent risks of blockchain
                  technology, including but not limited to smart contract
                  vulnerabilities, network congestion, regulatory changes, and
                  market volatility. Horizon Studio is not liable for losses
                  related to these risks.
                </p>

                <h2 className="text-2xl font-bold text-white mb-6 mt-12">
                  Limitation of Liability
                </h2>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  In no event shall Horizon Studio be liable for any indirect,
                  incidental, special, consequential, or punitive damages,
                  including without limitation, loss of profits, data, use,
                  goodwill, or other intangible losses, resulting from your use
                  of our services.
                </p>

                <h2 className="text-2xl font-bold text-white mb-6 mt-12">
                  Confidentiality
                </h2>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  We maintain strict confidentiality regarding client projects
                  and proprietary information. All team members sign
                  non-disclosure agreements, and we implement security measures
                  to protect sensitive data.
                </p>

                <h2 className="text-2xl font-bold text-white mb-6 mt-12">
                  Service Termination
                </h2>
                <p className="text-gray-300 mb-4 leading-relaxed">
                  Either party may terminate services with written notice. Upon
                  termination:
                </p>
                <ul className="text-gray-300 mb-4 space-y-2">
                  <li>
                    • Payment is due for all completed work and services
                    rendered
                  </li>
                  <li>
                    • For hosted solutions: Access and data export will be
                    provided for a transition period
                  </li>
                  <li>
                    • For self-hosted projects: All deliverables and code will
                    be transferred
                  </li>
                  <li>
                    • Confidentiality obligations remain in effect indefinitely
                  </li>
                </ul>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  For ongoing hosting and maintenance services, a reasonable
                  notice period allows for smooth transition or migration. We
                  ensure clients can retrieve their data and maintain business
                  continuity regardless of termination circumstances.
                </p>

                <h2 className="text-2xl font-bold text-white mb-6 mt-12">
                  Governing Law
                </h2>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  These terms shall be governed by and construed in accordance
                  with applicable laws. Any disputes will be resolved through
                  binding arbitration or appropriate legal proceedings.
                </p>

                <h2 className="text-2xl font-bold text-white mb-6 mt-12">
                  Changes to Terms
                </h2>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  We reserve the right to modify these terms at any time.
                  Changes will be effective immediately upon posting. Continued
                  use of our services constitutes acceptance of modified terms.
                </p>

                <h2 className="text-2xl font-bold text-white mb-6 mt-12">
                  Contact Information
                </h2>
                <p className="text-gray-300 mb-4 leading-relaxed">
                  For questions about these Terms of Service, please contact us:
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
