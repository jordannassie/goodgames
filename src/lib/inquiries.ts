import { z } from "zod";

export const inquirySchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(80),
  company: z.string().trim().min(2, "Enter your company.").max(120),
  email: z.string().trim().email("Enter a valid email.").max(160),
  website: z.string().trim().max(200).optional().or(z.literal("")),
  region: z.string().trim().min(2, "Enter your operating region.").max(80),
  game: z.string().trim().max(40).optional().or(z.literal("")),
  message: z.string().trim().min(10, "Tell us a little more.").max(2000),
  company_website_confirm: z.string().max(200).optional().or(z.literal("")),
});

export type InquiryInput = z.infer<typeof inquirySchema>;
