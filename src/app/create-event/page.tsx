"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { ProtectedRoute } from "@/components/shared/protected-route";
import { EventForm } from "@/components/forms/event-form";
import { createEvent } from "@/services/events";
import type { EventFormValues } from "@/schemas/event";

export default function CreateEventPage() {
  const router = useRouter();

  const handleCreate = async (values: EventFormValues) => {
    try {
      await createEvent(values);
      toast.success("Event created and published!");
      router.push("/events");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to create event."
      );
    }
  };

  return (
    <ProtectedRoute>
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm sm:p-8 dark:border-[#22352A] dark:bg-[#111C16]"
        >
          <div className="mb-7 border-b border-[#E5E7EB] pb-5 dark:border-[#22352A]">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              Organize Impact
            </p>
            <h1 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#111827] sm:text-3xl dark:text-white">
              Create a Community Event
            </h1>
            <p className="mt-1.5 text-sm text-[#4B5563] dark:text-gray-400">
              Share your initiative with local volunteers and start building a
              team.
            </p>
          </div>

          <EventForm mode="create" onSubmit={handleCreate} />
        </motion.div>
      </div>
    </ProtectedRoute>
  );
}
