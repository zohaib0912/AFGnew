import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validators";
import { sendContactEmail } from "@/lib/email";
import { allowRequest, clientKey } from "@/lib/rate-limit";

export async function POST(request: Request) {
  try {
    if (!allowRequest(clientKey(request, "contact"))) {
      return NextResponse.json(
        {
          success: false,
          error: { code: "RATE_LIMIT", message: "Please try again shortly." },
        },
        { status: 429 }
      );
    }
    const body = await request.json();
    if (body.website) {
      return NextResponse.json({ success: true, message: "Received." });
    }
    const parsed = contactSchema.safeParse(body);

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

    await sendContactEmail(parsed.data);

    return NextResponse.json({
      success: true,
      message: "Contact form submitted successfully.",
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: {
          code: "SERVER_ERROR",
          message:
            error instanceof Error ? error.message : "Failed to send email",
        },
      },
      { status: 500 }
    );
  }
}
