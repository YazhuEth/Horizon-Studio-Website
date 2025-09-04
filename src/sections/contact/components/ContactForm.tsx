"use client";

import {
  useState,
  useImperativeHandle,
  forwardRef,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { SocialPlatformSelector } from "./SocialPlatformSelector";
import { StatusMessage } from "./StatusMessage";
import type { ContactFormData, FormStatus } from "@/types/contact";

const INPUT_STYLES = {
  base: "w-full bg-white/[0.03] border border-white/[0.12] rounded-xl text-white text-sm sm:text-base placeholder-gray-500 focus:border-sky-400/50 focus:bg-white/[0.05] transition-all duration-300 outline-none",
  padding: "px-3 sm:px-4 py-2.5 sm:py-3",
  social: "pl-10 sm:pl-12 pr-3 sm:pr-4 py-2.5 sm:py-3",
};

interface ContactFormProps {
  onSubmit: (data: ContactFormData) => Promise<void>;
  status: FormStatus;
}

export interface ContactFormRef {
  resetForm: () => void;
}

export const ContactForm = forwardRef<ContactFormRef, ContactFormProps>(
  function ContactForm({ onSubmit, status }, ref) {
    const [formData, setFormData] = useState<ContactFormData>({
      name: "",
      email: "",
      social: "",
      message: "",
      platform: "telegram",
    });

    const handleInputChange = (
      e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
      const { name, value } = e.target;
      setFormData((prev) => ({ ...prev, [name]: value }));
    };

    useImperativeHandle(ref, () => ({
      resetForm: () => {
        setFormData({
          name: "",
          email: "",
          social: "",
          message: "",
          platform: "telegram",
        });
      },
    }));

    const handleSubmit = async (e: FormEvent) => {
      e.preventDefault();
      await onSubmit(formData);
    };

    return (
      <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
        {/* Name and Email Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          <div className="space-y-2">
            <label
              htmlFor="name"
              className="text-gray-300 text-xs sm:text-sm font-medium"
            >
              Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
              className={`${INPUT_STYLES.base} ${INPUT_STYLES.padding}`}
              placeholder="Your full name"
            />
          </div>
          <div className="space-y-2">
            <label
              htmlFor="email"
              className="text-gray-300 text-xs sm:text-sm font-medium"
            >
              Email *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
              className={`${INPUT_STYLES.base} ${INPUT_STYLES.padding}`}
              placeholder="your@email.com"
            />
          </div>
        </div>

        {/* Social Handle */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label
              htmlFor="social"
              className="text-gray-300 text-xs sm:text-sm font-medium"
            >
              Social Handle
            </label>
            <SocialPlatformSelector
              platform={formData.platform}
              onChange={(platform) =>
                setFormData((prev) => ({ ...prev, platform }))
              }
            />
          </div>
          <div className="relative">
            <div className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2">
              <svg
                className="w-3 h-3 sm:w-4 sm:h-4 mr-1.5 sm:mr-2"
                fill={`url(#${formData.platform}-gradient)`}
                viewBox="0 0 24 24"
              >
                <defs>
                  <linearGradient
                    id={`${formData.platform}-gradient`}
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
                  d={
                    formData.platform === "telegram"
                      ? "M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"
                      : "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
                  }
                />
              </svg>
            </div>
            <input
              type="text"
              id="social"
              name="social"
              value={formData.social}
              onChange={handleInputChange}
              className={`${INPUT_STYLES.base} ${INPUT_STYLES.social}`}
              placeholder="@username"
            />
          </div>
        </div>

        {/* Message */}
        <div className="space-y-2">
          <label
            htmlFor="message"
            className="text-gray-300 text-sm font-medium"
          >
            Message *{" "}
            <span className="text-gray-500 font-normal">
              (min. 30 characters)
            </span>
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleInputChange}
            required
            minLength={30}
            rows={5}
            className={`${INPUT_STYLES.base} ${INPUT_STYLES.padding} resize-none`}
            placeholder="Tell us about your project, requirements, or any questions you have..."
          />
        </div>

        {/* Status Messages */}
        {status.status === "success" && (
          <StatusMessage
            type="success"
            title="Message Sent Successfully!"
            message="Thank you for reaching out. We've received your message and will get back to you within 24 hours."
          />
        )}

        {status.status === "error" && (
          <StatusMessage
            type="error"
            title="Message Failed to Send"
            message={
              status.errorMessage ||
              "Something went wrong. Please check your connection and try again."
            }
          />
        )}

        {/* Submit Button */}
        <div className="flex justify-center sm:justify-start">
          <button
            type="submit"
            disabled={status.isSubmitting || formData.message.length < 30}
            className={`group inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 bg-white/[0.08] border border-white/[0.12] hover:bg-white/[0.12] hover:border-white/[0.2] text-white text-sm sm:text-base font-medium rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${
              status.isSubmitting ? "animate-pulse" : ""
            }`}
          >
            {status.isSubmitting ? (
              <>
                <div className="w-3 h-3 sm:w-4 sm:h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span className="bg-gradient-to-r from-white to-sky-400 bg-clip-text text-transparent">
                  Sending...
                </span>
              </>
            ) : (
              <>
                <span className="bg-gradient-to-r from-white to-sky-400 bg-clip-text text-transparent">
                  Send Message
                </span>
                <svg
                  className="w-3 h-3 sm:w-4 sm:h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:scale-110"
                  fill="none"
                  stroke="url(#gradient-icon)"
                  viewBox="0 0 24 24"
                >
                  <defs>
                    <linearGradient
                      id="gradient-icon"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="0%"
                    >
                      <stop offset="0%" stopColor="rgb(255, 255, 255)" />
                      <stop offset="100%" stopColor="rgb(56, 189, 248)" />
                    </linearGradient>
                  </defs>
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                  />
                </svg>
              </>
            )}
          </button>
        </div>
      </form>
    );
  }
);
