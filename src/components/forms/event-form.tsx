"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarPlus, Save } from "lucide-react";
import { EVENT_TYPES } from "@/types";
import { eventFormSchema, type EventFormValues } from "@/schemas/event";
import { getMinFutureDateTimeLocal } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";

interface EventFormProps {
  defaultValues?: Partial<EventFormValues>;
  onSubmit: (values: EventFormValues) => Promise<void>;
  submitLabel?: string;
  mode?: "create" | "edit";
  onCancel?: () => void;
}

export function EventForm({
  defaultValues,
  onSubmit,
  submitLabel,
  mode = "create",
  onCancel,
}: EventFormProps) {
  const [minDate, setMinDate] = React.useState("");

  React.useEffect(() => {
    setMinDate(getMinFutureDateTimeLocal());
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<EventFormValues>({
    resolver: zodResolver(eventFormSchema),
    defaultValues: {
      title: defaultValues?.title ?? "",
      description: defaultValues?.description ?? "",
      eventType: defaultValues?.eventType ?? "Cleanup",
      thumbnailImage: defaultValues?.thumbnailImage ?? "",
      location: defaultValues?.location ?? "",
      eventDate: defaultValues?.eventDate ?? "",
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <Input
        label="Event Title"
        placeholder="e.g., Dhanmondi Lake Morning Cleanup"
        error={errors.title?.message}
        {...register("title")}
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <Select
          label="Event Category"
          error={errors.eventType?.message}
          {...register("eventType")}
        >
          {EVENT_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </Select>

        <Input
          label="Event Date & Time"
          type="datetime-local"
          min={minDate}
          error={errors.eventDate?.message}
          {...register("eventDate")}
        />
      </div>

      <Input
        label="Location"
        placeholder="e.g., Dhanmondi Lake, Dhaka"
        error={errors.location?.message}
        {...register("location")}
      />

      <Input
        label="Thumbnail Image URL"
        type="url"
        placeholder="https://images.unsplash.com/photo-..."
        hint="Provide a valid http:// or https:// image link"
        error={errors.thumbnailImage?.message}
        {...register("thumbnailImage")}
      />

      <Textarea
        label="Description"
        placeholder="Describe the event goals, what volunteers should bring, and where to meet..."
        rows={5}
        error={errors.description?.message}
        {...register("description")}
      />

      <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
        {onCancel && (
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
        )}
        <Button type="submit" variant="primary" isLoading={isSubmitting}>
          {mode === "edit" ? (
            <Save className="h-4 w-4" />
          ) : (
            <CalendarPlus className="h-4 w-4" />
          )}
          {submitLabel || (mode === "edit" ? "Save Changes" : "Publish Event")}
        </Button>
      </div>
    </form>
  );
}
