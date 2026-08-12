import { z } from "zod";

export const contactSchema = z.object({
  fullName: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be under 100 characters")
    .regex(/^[^\r\n]*$/, "Name cannot contain line breaks"),

  email: z
    .string()
    .email("Please enter a valid work email"),

  company: z
    .string()
    .min(1, "Company name is required")
    .max(100, "Company name must be under 100 characters")
    .regex(/^[^\r\n]*$/, "Company name cannot contain line breaks"),

  industry: z.enum(
    [
      "Tech Support",
      "Agriculture",
      "Retail",
      "Education",
      "Healthcare",
      "AI Automations",
      "Analytics",
      "Food & Beverages",
      "IoT & Drone Tech",
      "Other",
    ],
    { error: "Please select an industry" }
  ),

  budget: z
    .enum([
      "Under ₹5,00,000",
      "₹5,00,000 – ₹10,00,000",
      "₹10,00,000 – ₹25,00,000",
      "₹25,00,000+",
      "Let's Discuss",
    ])
    .optional(),

  phone: z
    .string()
    .max(30, "Phone number must be under 30 characters")
    .regex(/^[^\r\n]*$/, "Phone number cannot contain line breaks")
    .optional()
    .or(z.literal("")),

  message: z
    .string()
    .min(20, "Message must be at least 20 characters")
    .max(2000, "Message must be under 2000 characters"),
});

export type ContactFormData = z.infer<typeof contactSchema>;
