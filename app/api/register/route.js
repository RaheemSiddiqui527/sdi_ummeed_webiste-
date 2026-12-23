import { NextResponse } from "next/server";
import { getSupabasePublicServerClient } from "@/lib/supabase/server";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";
import { sanitizeText } from "@/lib/utils";
import {
  commonInfoSchema,
  professionalSchema,
  studentSchema,
  userTypes,
} from "@/lib/validations/registration";

export async function POST(request) {
  try {
    const ip = getClientIp(request);
    const { allowed } = checkRateLimit(`register:${ip}`, { windowMs: 60_000, max: 6 });
    if (!allowed) {
      return NextResponse.json(
        { error: "Too many registration attempts. Please wait a minute and try again." },
        { status: 429 }
      );
    }

    const body = await request.json();

    // Honeypot spam check
    if (body?.website) {
      return NextResponse.json({ ok: true }, { status: 200 });
    }

    const userType = body?.userType;
    if (!userTypes.includes(userType)) {
      return NextResponse.json({ error: "Invalid registration type." }, { status: 400 });
    }

    const commonParsed = commonInfoSchema.safeParse(body?.commonInfo);
    if (!commonParsed.success) {
      return NextResponse.json(
        { error: "Please check your personal details and try again." },
        { status: 400 }
      );
    }

    const typeSchema = userType === "student" ? studentSchema : professionalSchema;
    const typeParsed = typeSchema.safeParse(body?.typeSpecificInfo);
    if (!typeParsed.success) {
      return NextResponse.json(
        { error: "Please complete all required registration fields." },
        { status: 400 }
      );
    }

    const common = commonParsed.data;
    const details = typeParsed.data;

    const payload = {
      user_type: userType,
      full_name: sanitizeText(common.fullName),
      email: sanitizeText(common.email).toLowerCase(),
      phone: sanitizeText(common.phone),
      city: sanitizeText(common.city),
      gender: common.gender,
      referral_source: common.referralSource ? sanitizeText(common.referralSource) : null,
      date_of_birth: userType === "student" ? details.dateOfBirth : null,
      education_level: userType === "student" ? details.educationLevel : null,
      institution_name: userType === "student" ? sanitizeText(details.institutionName) : null,
      stream: userType === "student" && details.stream ? sanitizeText(details.stream) : null,
      career_interests:
        userType === "student" && details.careerInterests
          ? sanitizeText(details.careerInterests)
          : null,
      interests: userType === "student" ? details.interests : null,
      profession: userType === "professional" ? sanitizeText(details.profession) : null,
      organization:
        userType === "professional" && details.organization
          ? sanitizeText(details.organization)
          : null,
      years_of_experience: userType === "professional" ? details.yearsOfExperience : null,
      area_of_expertise:
        userType === "professional" ? sanitizeText(details.areaOfExpertise) : null,
      contribution_interests:
        userType === "professional" ? details.contributionInterests : null,
      linkedin_url:
        userType === "professional" && details.linkedinUrl ? details.linkedinUrl.trim() : null,
    };

    const supabase = getSupabasePublicServerClient();
    if (!supabase) {
      return NextResponse.json(
        { error: "Registration service is currently unavailable." },
        { status: 503 }
      );
    }

    const { error } = await supabase.from("registrations").insert(payload);

    if (error) {
      console.error("Supabase registration insert failed:", error.code, error.message);
      if (error.code === "23505") {
        return NextResponse.json(
          { error: "A registration with these details already exists." },
          { status: 409 }
        );
      }
      return NextResponse.json(
        { error: "Unable to complete registration right now. Please try again shortly." },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (err) {
    console.error("Registration API error:", err);
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
