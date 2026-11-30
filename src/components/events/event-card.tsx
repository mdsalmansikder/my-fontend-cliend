"use client";

import Link from "next/link";
import { ArrowRight, Calendar, MapPin, Users } from "lucide-react";
import { motion } from "framer-motion";
import type { EventItem } from "@/types";
import { cn, formatEventDate, getCategoryBadgeClass } from "@/lib/utils";
import { SafeImage } from "@/components/shared/safe-image";
import { Button } from "@/components/ui/button";

interface EventCardProps {
  event: EventItem;
  showOrganizer?: boolean;
  index?: number;
}

export function EventCard({
  event,
  showOrganizer = true,
  index = 0,
}: EventCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: Math.min(index * 0.05, 0.25) }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md dark:border-[#22352A] dark:bg-[#111C16]"
    >
      <div className="relative h-48 w-full overflow-hidden bg-emerald-950/10">
        <SafeImage
          src={event.thumbnailImage}
          alt={event.title}
          fallbackText={event.eventType}
          className="h-full w-full transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3.5 top-3.5">
          <span
            className={cn(
              "inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold backdrop-blur-xs",
              getCategoryBadgeClass(event.eventType)
            )}
          >
            {event.eventType}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div className="space-y-3">
          <h3 className="line-clamp-2 text-lg font-bold leading-snug text-[#111827] transition-colors group-hover:text-[#14532D] dark:text-gray-100 dark:group-hover:text-emerald-400">
            {event.title}
          </h3>

          <div className="space-y-1.5 text-sm text-[#4B5563] dark:text-gray-400">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <span className="truncate">{formatEventDate(event.eventDate)}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <span className="truncate">{event.location}</span>
            </div>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-[#E5E7EB] pt-4 dark:border-[#22352A]">
          <div className="min-w-0 pr-2">
            {showOrganizer && event.organizerName ? (
              <p className="truncate text-xs font-medium text-[#4B5563] dark:text-gray-400">
                By{" "}
                <span className="font-semibold text-[#111827] dark:text-gray-200">
                  {event.organizerName}
                </span>
              </p>
            ) : (
              <p className="flex items-center gap-1.5 text-xs font-medium text-[#4B5563] dark:text-gray-400">
                <Users className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                {event.participantsCount ?? 0} joined
              </p>
            )}
          </div>

          <Link href={`/events/${event._id}`}>
            <Button variant="secondary" size="sm" className="shrink-0">
              View Event
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
