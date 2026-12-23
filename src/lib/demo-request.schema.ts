import { z } from "zod";
import { SERVICE_NAMES } from "./site";

export const demoRequestSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name").max(100, "Name is too long"),
  organization: z
    .string()
    .trim()
    .min(2, "Please enter your institution or company")
    .max(150, "Name is too long"),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s-]{7,20}$/, "Please enter a valid phone number"),
  email: z.string().trim().email("Please enter a valid email").max(255, "Email is too long"),
  service: z
    .string()
    .refine((v) => SERVICE_NAMES.includes(v), "Please choose a service"),
  message: z.string().trim().max(1000, "Message must be under 1000 characters"),
  // Hidden field a person leaves empty.
  website: z.string().max(200),
});

export type DemoRequestInput = z.infer<typeof demoRequestSchema>;
