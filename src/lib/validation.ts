import type { ContactFormData } from "@/types/contact";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_NAME_LENGTH = 2;
const MIN_MESSAGE_LENGTH = 30;
const VALID_PLATFORMS = ["telegram", "twitter"] as const;

export function validateContactData(data: unknown): ContactFormData {
  if (!data || typeof data !== "object") {
    throw new Error("Invalid data format");
  }

  const { name, email, message, social, platform } = data as Record<
    string,
    unknown
  >;

  // Name validation
  if (
    !name ||
    typeof name !== "string" ||
    name.trim().length < MIN_NAME_LENGTH
  ) {
    throw new Error(`Name is required (minimum ${MIN_NAME_LENGTH} characters)`);
  }

  // Email validation
  if (!email || typeof email !== "string") {
    throw new Error("Email is required");
  }
  if (!EMAIL_REGEX.test(email)) {
    throw new Error("Invalid email format");
  }

  // Message validation
  if (
    !message ||
    typeof message !== "string" ||
    message.trim().length < MIN_MESSAGE_LENGTH
  ) {
    throw new Error(
      `Message is required (minimum ${MIN_MESSAGE_LENGTH} characters)`
    );
  }

  // Platform validation
  if (
    social &&
    platform &&
    !VALID_PLATFORMS.includes(platform as (typeof VALID_PLATFORMS)[number])
  ) {
    throw new Error("Invalid platform specified");
  }

  // Return sanitized data
  return {
    name: name.trim(),
    email: email.trim().toLowerCase(),
    message: message.trim(),
    social: social && typeof social === "string" ? social.trim() : undefined,
    platform: platform as "telegram" | "twitter",
  };
}
