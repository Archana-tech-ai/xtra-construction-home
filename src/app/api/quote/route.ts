import { NextRequest, NextResponse } from "next/server";

interface QuotePayload {
  name?: string;
  email?: string;
  subject?: string;
  department?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as QuotePayload;
    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const subject = body.subject?.trim() ?? "";
    const department = body.department?.trim() ?? "Business Department";
    const message = body.message?.trim() ?? "";

    const errors: Record<string, string> = {};

    if (!name) {
      errors.name = "Your name is required.";
    }
    if (!email) {
      errors.email = "Your email is required.";
    } else if (!EMAIL_REGEX.test(email)) {
      errors.email = "Please enter a valid email address.";
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Please fix the highlighted fields and try again.",
          errors,
        },
        { status: 400 }
      );
    }

    const referenceId = `XTRA-${Date.now().toString(36).toUpperCase()}`;

    // In production, forward this payload to your CRM, SMTP provider, or database.
    console.info("[Quote Request]", {
      referenceId,
      name,
      email,
      subject,
      department,
      messageLength: message.length,
    });

    return NextResponse.json(
      {
        success: true,
        referenceId,
        message: `Thank you, ${name}! Your quote request (${referenceId}) has been received by our ${department}. We will contact you shortly.`,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Invalid request payload. Please submit valid JSON.",
      },
      { status: 400 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    endpoint: "/api/quote",
    method: "POST",
    requiredFields: ["name", "email"],
    optionalFields: ["subject", "department", "message"],
    status: "operational",
  });
}
