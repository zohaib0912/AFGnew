import { NextResponse } from "next/server";
import { quoteSchema } from "@/lib/validators";
import { sendQuoteEmail } from "@/lib/email";
import { allowRequest, clientKey } from "@/lib/rate-limit";

const MAX_ATTACHMENT_BYTES = 5 * 1024 * 1024;
const ALLOWED_TYPES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "image/jpeg",
  "image/png",
]);

function rateLimited() {
  return NextResponse.json(
    {
      success: false,
      error: { code: "RATE_LIMIT", message: "Please try again shortly." },
    },
    { status: 429 }
  );
}

export async function POST(request: Request) {
  try {
    if (!allowRequest(clientKey(request, "quote"))) {
      return rateLimited();
    }

    const contentType = request.headers.get("content-type") ?? "";
    let payload: Record<string, unknown>;
    let attachment: { filename: string; content: Buffer } | undefined;

    if (contentType.includes("multipart/form-data")) {
      const form = await request.formData();
      payload = {
        name: String(form.get("name") ?? ""),
        company: String(form.get("company") ?? ""),
        email: String(form.get("email") ?? ""),
        phone: String(form.get("phone") ?? ""),
        service: String(form.get("service") ?? ""),
        sector: String(form.get("sector") ?? "") || undefined,
        location: String(form.get("location") ?? ""),
        sites: String(form.get("sites") ?? "") || undefined,
        startDate: String(form.get("startDate") ?? "") || undefined,
        frequency: String(form.get("frequency") ?? "") || undefined,
        message: String(form.get("message") ?? ""),
        consent: form.get("consent") === "on" || form.get("consent") === "true",
        website: String(form.get("website") ?? "") || undefined,
        source: String(form.get("source") ?? "") || undefined,
      };

      const file = form.get("attachment");
      if (file instanceof File && file.size > 0) {
        if (file.size > MAX_ATTACHMENT_BYTES) {
          return NextResponse.json(
            {
              success: false,
              error: {
                code: "VALIDATION_ERROR",
                message: "Attachment must be 5MB or smaller.",
              },
            },
            { status: 400 }
          );
        }
        if (file.type && !ALLOWED_TYPES.has(file.type)) {
          return NextResponse.json(
            {
              success: false,
              error: {
                code: "VALIDATION_ERROR",
                message: "Attachment must be a PDF, Word document, JPG or PNG.",
              },
            },
            { status: 400 }
          );
        }
        const buffer = Buffer.from(await file.arrayBuffer());
        attachment = { filename: file.name || "attachment", content: buffer };
      }
    } else {
      payload = await request.json();
    }

    if (payload.website) {
      return NextResponse.json({ success: true, message: "Received." });
    }

    const parsed = quoteSchema.safeParse(payload);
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

    await sendQuoteEmail(parsed.data, attachment);
    return NextResponse.json({
      success: true,
      message: "Quote request submitted successfully.",
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: {
          code: "SERVER_ERROR",
          message: error instanceof Error ? error.message : "Failed to send email",
        },
      },
      { status: 500 }
    );
  }
}
