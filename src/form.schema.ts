import { z } from "zod";

export const UserSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Name is required")
    .max(100, "Name must be at most 100 characters")
    .regex(/^[a-zA-Z\s.]+$/, "Name can only contain letters, spaces, and dots"),

  profession: z
    .string()
    .trim()
    .min(1, "Profession is required")
    .max(100, "Profession must be at most 100 characters")
    .regex(
      /^[a-zA-Z\s.,]+$/,
      "Profession can only contain letters, spaces, commas, and dots",
    ),

  company: z
    .string()
    .trim()
    .min(1, "Company is required")
    .max(150, "Company must be at most 150 characters")
    .regex(/^[a-zA-Z0-9\s\-.,&@]+$/, "Company contains invalid characters"),

  location: z
    .string()
    .trim()
    .max(100, "Location must be at most 100 characters")
    .optional()
    .transform((val) => val ?? "")
    .refine(
      (val) => val === "" || /^[a-zA-Z\s.,]+$/.test(val),
      "Location can only contain letters, spaces, commas, and dots",
    ),
});

export type UserPayloadSchema = z.infer<typeof UserSchema>;
export type FormErrors = Partial<Record<keyof UserPayloadSchema, string[]>>;
