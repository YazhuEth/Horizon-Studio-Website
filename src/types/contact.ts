// Form Data Types
export interface ContactFormData {
  name: string;
  email: string;
  social?: string;
  message: string;
  platform: "telegram" | "twitter";
}

export interface FormStatus {
  isSubmitting: boolean;
  status: "idle" | "success" | "error";
  errorMessage: string;
}

// API Types
export interface ApiResponse {
  success: boolean;
  message?: string;
  error?: string;
}

// Telegram Types
export interface TelegramResponse {
  ok: boolean;
  description?: string;
  result?: Record<string, unknown>;
}

// Component Props Types
export interface ContactFormProps {
  onSubmit: (data: ContactFormData) => Promise<void>;
  status: FormStatus;
}

export interface SocialPlatformSelectorProps {
  platform: "telegram" | "twitter";
  onChange: (platform: "telegram" | "twitter") => void;
}

export interface StatusMessageProps {
  type: "success" | "error";
  title: string;
  message: string;
}
