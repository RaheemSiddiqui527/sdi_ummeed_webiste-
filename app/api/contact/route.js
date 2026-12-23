import { NextResponse } from "next/server";
import { getSupabasePublicServerClient } from "@/lib/supabase/server";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";
import { sanitizeText } from "@/lib/utils";
import { contactSchema } from "@/lib/validations/contact";

export async function POST(request) {
  try {
    const ip = getClientIp(request);
    const { allowed } = checkRateLimit(`contact:${ip}`, { windowMs: 60_000, max: 5 });
    if (!allowed) {
      return NextResponse.json(
        { error: "Too many messages sent. Please wait a minute before trying again." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      const firstIssue = parsed.error.issues?.[0]?.message || "Please check the form fields.";
      return NextResponse.json({ error: firstIssue }, { status: 400 });
    }

    // Honeypot check: silently succeed without storing bot submissions
    if (parsed.data.website) {
      return NextResponse.json({ ok: true }, { status: 200 });
    }

    const supabase = getSupabasePublicServerClient();
    if (!supabase) {
      return NextResponse.json(
        { error: "Contact service is temporarily unavailable." },
        { status: 503 }
      );
    }

    const { error } = await supabase.from("contact_inquiries").insert({
      full_name: sanitizeText(parsed.data.fullName),
      email: sanitizeText(parsed.data.email).toLowerCase(),
      phone: parsed.data.phone ? sanitizeText(parsed.data.phone) : null,
      city: parsed.data.city ? sanitizeText(parsed.data.city) : null,
      topic: sanitizeText(parsed.data.topic),
      message: sanitizeText(parsed.data.message),
    });

    if (error) {
      console.error("Contact inquiry insert error:", error.code, error.message);
      return NextResponse.json(
        {
          error:
            "We could not save your message online right now. Please email teamsdiummeed@gmail.com or call +91 97683 15800.",
        },
        { status: 503 }
      );
    }

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}
