import { NextRequest, NextResponse } from "next/server";
import { validateContactData } from "@/lib/validation";
import { sendToTelegram } from "@/lib/telegram";
import type { ApiResponse } from "@/types/contact";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validatedData = validateContactData(body);
    await sendToTelegram(validatedData);

    const response: ApiResponse = {
      success: true,
      message: "Message sent successfully",
    };

    return NextResponse.json(response, { status: 200 });
  } catch (error) {
    console.error("Contact API error:", error);

    const response: ApiResponse = {
      success: false,
      error: error instanceof Error ? error.message : "Internal server error",
    };

    return NextResponse.json(response, { status: 400 });
  }
}

export async function GET() {
  return NextResponse.json({
    service: "Horizon Studio Contact API",
    status: "operational",
    version: "1.0",
  });
}
