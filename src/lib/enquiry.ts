import { z } from "zod";

export const ENQUIRY_TYPES = [
  "General question",
  "Bulk or party order",
  "Feedback",
  "Something else",
] as const;

export const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(80, "Name must be under 80 characters."),
  phone: z
    .string()
    .trim()
    .regex(/^(\+91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}$/, "Enter a valid 10-digit mobile number."),
  email: z
    .string()
    .trim()
    .max(255, "Email must be under 255 characters.")
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, "Enter a valid email address."),
  type: z.enum(ENQUIRY_TYPES, "Please choose an enquiry type."),
  message: z
    .string()
    .trim()
    .min(10, "Please write at least 10 characters.")
    .max(1000, "Message must be under 1000 characters."),
});

export type EnquiryField = keyof z.infer<typeof enquirySchema>;
export type EnquiryErrors = Partial<Record<EnquiryField, string>>;

/** Returns one message per invalid field, or an empty object when the enquiry is valid. */
export function validateEnquiry(values: Record<EnquiryField, string>): EnquiryErrors {
  const result = enquirySchema.safeParse(values);
  if (result.success) return {};
  const errors: EnquiryErrors = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0];
    if (typeof field === "string" && field in values) {
      const key = field as EnquiryField;
      errors[key] ??= issue.message;
    }
  }
  return errors;
}
