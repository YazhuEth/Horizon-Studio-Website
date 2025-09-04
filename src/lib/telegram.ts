import type { ContactFormData, TelegramResponse } from "@/types/contact";

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID;

function formatMessage(data: ContactFormData): string {
  const timestamp = new Date().toLocaleString("en-US", {
    timeZone: "Europe/Paris",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return `
New Contact Request | Horizon Studio

Client Information:
- Name: ${data.name}
- Email: ${data.email}
${
  data.social
    ? `- ${data.platform === "twitter" ? "X" : "Telegram"}: ${data.social}`
    : ""
}

Message:
${data.message}

Received: ${timestamp}
`.trim();
}

export async function sendToTelegram(
  data: ContactFormData
): Promise<TelegramResponse> {
  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
    throw new Error("Missing Telegram configuration");
  }

  const message = formatMessage(data);
  const telegramUrl = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;

  const response = await fetch(telegramUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: TELEGRAM_CHAT_ID,
      text: message,
    }),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(`Telegram error: ${result.description || "Unknown error"}`);
  }

  return result;
}
