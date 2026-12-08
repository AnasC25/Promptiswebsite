import { z } from "zod";
import { budgetOptions } from "@/lib/data/site";
import { services } from "@/lib/data/services";

export const contactSchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name.").max(120),
  email: z.email("Enter a valid business email."),
  company: z.string().trim().min(2, "Enter your company name.").max(160),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+().\-\s]{6,40}$/, "Enter a phone number we can call."),
  service: z
    .string()
    .refine((value) => services.some((service) => service.slug === value), "Select a service."),
  budget: z
    .string()
    .refine((value) => budgetOptions.some((option) => option.id === value), "Select a budget range."),
  message: z
    .string()
    .trim()
    .min(20, "Describe the project in at least a few sentences.")
    .max(5000),
  companyWebsite: z.string().optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;

export function fieldErrors(error: z.ZodError) {
  const map: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!map[key]) map[key] = issue.message;
  }
  return map;
}
