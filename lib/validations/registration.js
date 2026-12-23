import { z } from "zod";

export const userTypes = ["student", "professional"];

export const educationLevels = [
  "High School",
  "Undergraduate",
  "Graduate",
  "Post Graduate",
  "PhD",
  "Other",
];

export const experienceLevels = [
  "0-2 years",
  "3-5 years",
  "6-10 years",
  "10+ years",
];

export const studentInterests = [
  "Career Counseling",
  "Skill Development",
  "Mentorship",
  "Internship Opportunities",
  "Scholarship Guidance",
  "Competitive Exam Preparation",
  "Personality Development",
  "Leadership Programs",
];

export const professionalContributions = [
  "Mentoring Students",
  "Career Guidance Sessions",
  "Skill Training Workshops",
  "Financial Support/Sponsorship",
  "Internship/Job Opportunities",
  "Guest Lectures",
  "Networking Events",
  "Resource Development",
];

export const commonInfoSchema = z.object({
  fullName: z.string().trim().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().trim().email("Please enter a valid email").max(160),
  phone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Please enter a valid 10-digit Indian mobile number"),
  city: z.string().trim().min(2, "City is required").max(80),
  gender: z.enum(["male", "female"], {
    required_error: "Please select a gender",
  }),
  referralSource: z.string().trim().max(120).optional().or(z.literal("")),
});

export const studentSchema = z.object({
  dateOfBirth: z.string().min(1, "Date of birth is required"),
  educationLevel: z.string().min(1, "Education level is required"),
  institutionName: z.string().trim().min(2, "Institution name is required").max(160),
  stream: z.string().trim().max(100).optional().or(z.literal("")),
  careerInterests: z.string().trim().max(500).optional().or(z.literal("")),
  interests: z.array(z.string()).min(1, "Select at least one interest"),
});

export const professionalSchema = z.object({
  profession: z.string().trim().min(2, "Profession is required").max(120),
  organization: z.string().trim().max(160).optional().or(z.literal("")),
  yearsOfExperience: z.string().min(1, "Experience level is required"),
  areaOfExpertise: z.string().trim().min(2, "Area of expertise is required").max(160),
  contributionInterests: z
    .array(z.string())
    .min(1, "Select at least one contribution area"),
  linkedinUrl: z
    .string()
    .trim()
    .url("Please enter a valid URL")
    .optional()
    .or(z.literal("")),
});
