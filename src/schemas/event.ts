import { z } from "zod";
import { EVENT_TYPES } from "@/types";

const httpUrlSchema = z
  .string()
  .trim()
  .min(1, "Thumbnail image URL is required")
  .url("Please enter a valid image URL")
  .refine(
    (url) => url.startsWith("http://") || url.startsWith("https://"),
    "Image URL must use http:// or https://"
  );

export const eventFormSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Event title must be at least 3 characters")
    .max(150, "Event title cannot exceed 150 characters"),
  description: z
    .string()
    .trim()
    .min(20, "Description must be at least 20 characters")
    .max(5000, "Description cannot exceed 5000 characters"),
  eventType: z.enum(EVENT_TYPES, {
    message: "Please select a valid event category",
  }),
  thumbnailImage: httpUrlSchema,
  location: z
    .string()
    .trim()
    .min(3, "Location must be at least 3 characters")
    .max(200, "Location cannot exceed 200 characters"),
  eventDate: z
    .string()
    .min(1, "Event date is required")
    .refine((val) => {
      const parsed = new Date(val);
      return !Number.isNaN(parsed.getTime()) && parsed.getTime() > Date.now();
    }, "Event date and time must be in the future"),
});

export type EventFormValues = z.infer<typeof eventFormSchema>;
