import { NextResponse } from "next/server";
import { z } from "zod";
import { getSupabasePublicServerClient } from "@/lib/supabase/server";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

const newsletterSchema = z.object({
  email: z
    .string({ required_error: "Please enter a valid email address" })
    .trim()
    .email("Please enter a valid email address")
    .max(160),
  website: z.string().max(100).optional().or(z.literal("")),
});

export async function POST(request) {
  try {
    const ip = getClientIp(request);
    const { allowed } = checkRateLimit(`newsletter:${ip}`, { windowMs: 60_000, max: 5 });
    if (!allowed) {
      return NextResponse.json(
        { error: "Too many requests. Please try again in a minute." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = newsletterSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues?.[0]?.message || "Please enter a valid email." },
        { status: 400 }
      );
    }

    if (parsed.data.website) {
      return NextResponse.json({ ok: true }, { status: 200 });
    }

    const supabase = getSupabasePublicServerClient();
    if (!supabase) {
      return NextResponse.json({ error: "Service unavailable." }, { status: 503 });
    }

    const { error } = await supabase
      .from("newsletter_subscribers")
      .insert({ email: parsed.data.email.toLowerCase() });

    if (error) {
      if (error.code === "23505") {
        return NextResponse.json(
          { ok: true, message: "You are already subscribed to SDI Ummeed updates." },
          { status: 200 }
        );
      }
      console.error("Newsletter insert error:", error.code, error.message);
      return NextResponse.json(
        { error: "Updates subscription is currently unavailable. Please try again later." },
        { status: 503 }
      );
    }

    return NextResponse.json(
      { ok: true, message: "Thank you for subscribing to SDI Ummeed updates." },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}
