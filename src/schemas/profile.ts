import { z } from "zod";

export const profileFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Display name must be at least 2 characters")
    .max(100, "Display name cannot exceed 100 characters"),
  photoURL: z
    .string()
    .trim()
    .url("Please enter a valid URL")
    .refine(
      (url) => url.startsWith("http://") || url.startsWith("https://"),
      "Photo URL must use http:// or https://"
    )
    .or(z.literal("")),
});

export type ProfileFormValues = z.infer<typeof profileFormSchema>;
