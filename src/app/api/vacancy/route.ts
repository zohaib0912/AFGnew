import { NextResponse } from "next/server";
import { vacancyApplicationSchema } from "@/lib/validators";
import { sendVacancyApplicationEmail } from "@/lib/email";
import { allowRequest, clientKey } from "@/lib/rate-limit";

export async function POST(request: Request) {
  try {
    if (!allowRequest(clientKey(request, "vacancy"))) {
      return NextResponse.json(
        {
          success: false,
          error: { code: "RATE_LIMIT", message: "Please try again shortly." },
        },
        { status: 429 }
      );
    }
    const body = await request.json();
    const parsed = vacancyApplicationSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "VALIDATION_ERROR",
            message: parsed.error.issues[0]?.message ?? "Invalid input",
          },
        },
        { status: 400 }
      );
    }

    await sendVacancyApplicationEmail(parsed.data);

    return NextResponse.json({
      success: true,
      message: "Application submitted successfully.",
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: {
          code: "SERVER_ERROR",
          message:
            error instanceof Error ? error.message : "Failed to send application",
        },
      },
      { status: 500 }
    );
  }
}
