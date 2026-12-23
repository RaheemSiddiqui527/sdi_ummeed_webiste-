import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  createAdminSessionToken,
  EVENTS_ADMIN_COOKIE,
  getEventsAdminConfigStatus,
  isEventsAdminAuthenticated,
  verifyAdminPasscode,
} from "@/lib/eventsAdminAuth";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

export async function GET() {
  const config = getEventsAdminConfigStatus();
  const authenticated = config.ready ? await isEventsAdminAuthenticated() : false;
  return NextResponse.json({ authenticated, config });
}

export async function POST(request) {
  try {
    const config = getEventsAdminConfigStatus();
    if (!config.ready) {
      return NextResponse.json(
        {
          error:
            "Server configuration is incomplete. Add SUPABASE_SERVICE_ROLE_KEY and EVENTS_ADMIN_PASSCODE to your environment variables.",
          config,
        },
        { status: 503 }
      );
    }

    const ip = getClientIp(request);
    const { allowed } = checkRateLimit(`events-admin-auth:${ip}`, {
      windowMs: 60_000,
      max: 6,
    });
    if (!allowed) {
      return NextResponse.json(
        { error: "Too many login attempts. Please wait a minute and try again." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const passcode = typeof body?.passcode === "string" ? body.passcode : "";
    if (!verifyAdminPasscode(passcode)) {
      return NextResponse.json(
        { error: "Invalid passcode. Please check and try again." },
        { status: 401 }
      );
    }

    const token = createAdminSessionToken();
    const cookieStore = await cookies();
    cookieStore.set(EVENTS_ADMIN_COOKIE, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 12 * 60 * 60,
    });

    return NextResponse.json({ ok: true, authenticated: true });
  } catch {
    return NextResponse.json({ error: "Invalid login request." }, { status: 400 });
  }
}

export async function DELETE() {
  const cookieStore = await cookies();
  cookieStore.delete(EVENTS_ADMIN_COOKIE);
  return NextResponse.json({ ok: true, authenticated: false });
}
