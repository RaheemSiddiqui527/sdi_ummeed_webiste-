import crypto from "node:crypto";
import { cookies } from "next/headers";
import { createClient } from "@supabase/supabase-js";

export const EVENTS_ADMIN_COOKIE = "sdi_events_admin";
const SESSION_TTL_MS = 12 * 60 * 60 * 1000;

export function getEventsAdminConfigStatus() {
  const hasSupabaseUrl = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL?.trim());
  const hasServiceRoleKey = Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY?.trim());
  const hasAdminPasscode = Boolean(process.env.EVENTS_ADMIN_PASSCODE?.trim());

  return {
    hasSupabaseUrl,
    hasServiceRoleKey,
    hasAdminPasscode,
    ready: hasSupabaseUrl && hasServiceRoleKey && hasAdminPasscode,
  };
}

export function getSupabaseServiceClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (!supabaseUrl || !serviceKey) {
    return null;
  }

  return createClient(supabaseUrl, serviceKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

function getSigningSecret() {
  const passcode = process.env.EVENTS_ADMIN_PASSCODE?.trim() || "";
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() || "";
  if (!passcode || !serviceKey) return null;
  return crypto
    .createHash("sha256")
    .update(`sdi-events-admin:${passcode}:${serviceKey}`)
    .digest();
}

export function verifyAdminPasscode(input) {
  const expected = process.env.EVENTS_ADMIN_PASSCODE?.trim();
  if (!expected || typeof input !== "string") return false;

  const a = Buffer.from(input.trim(), "utf8");
  const b = Buffer.from(expected, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function createAdminSessionToken() {
  const secret = getSigningSecret();
  if (!secret) return null;

  const payload = JSON.stringify({
    exp: Date.now() + SESSION_TTL_MS,
    nonce: crypto.randomBytes(12).toString("hex"),
  });
  const encoded = Buffer.from(payload, "utf8").toString("base64url");
  const sig = crypto.createHmac("sha256", secret).update(encoded).digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifyAdminSessionToken(token) {
  const secret = getSigningSecret();
  if (!secret || typeof token !== "string" || !token.includes(".")) return false;

  const [encoded, sig] = token.split(".");
  if (!encoded || !sig) return false;

  const expectedSig = crypto
    .createHmac("sha256", secret)
    .update(encoded)
    .digest("base64url");

  const sigBuf = Buffer.from(sig, "utf8");
  const expectedBuf = Buffer.from(expectedSig, "utf8");
  if (sigBuf.length !== expectedBuf.length) return false;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return false;

  try {
    const parsed = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8"));
    return typeof parsed?.exp === "number" && parsed.exp > Date.now();
  } catch {
    return false;
  }
}

export async function isEventsAdminAuthenticated() {
  const cookieStore = await cookies();
  const token = cookieStore.get(EVENTS_ADMIN_COOKIE)?.value;
  return verifyAdminSessionToken(token);
}
