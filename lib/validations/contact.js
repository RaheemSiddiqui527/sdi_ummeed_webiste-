import { z } from "zod";

export const inquiryTopics = [
  "General Inquiry",
  "Career Guidance & Seminars",
  "School / Institutional Audit",
  "Volunteer / Professional Partnership",
  "Healthcare Camp Support",
  "Scholarship Support",
];

export const contactSchema = z.object({
  fullName: z
    .string({ required_error: "Please enter your full name" })
    .trim()
    .min(2, "Please enter your full name")
    .max(100),
  email: z
    .string({ required_error: "Please enter a valid email address" })
    .trim()
    .email("Please enter a valid email address")
    .max(160),
  phone: z
    .string()
    .trim()
    .max(20)
    .optional()
    .or(z.literal("")),
  city: z.string().trim().max(80).optional().or(z.literal("")),
  topic: z
    .string({ required_error: "Please choose a subject" })
    .trim()
    .min(2, "Please choose a subject")
    .max(100),
  message: z
    .string({ required_error: "Please share a message of at least 10 characters" })
    .trim()
    .min(10, "Please share a message of at least 10 characters")
    .max(2000),
  website: z.string().max(100).optional().or(z.literal("")), // honeypot
});
