import { NextResponse } from "next/server";
import { servicePlanSchema } from "@/lib/validators";
import { sendServicePlanEmail } from "@/lib/email";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = servicePlanSchema.safeParse(body);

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

    await sendServicePlanEmail(parsed.data);

    return NextResponse.json({
      success: true,
      message: "Service plan request submitted successfully.",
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
