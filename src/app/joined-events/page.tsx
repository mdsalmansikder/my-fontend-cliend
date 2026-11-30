"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpDown,
  Calendar,
  CalendarCheck,
  CheckCircle2,
  MapPin,
} from "lucide-react";
import type { JoinedEventItem } from "@/types";
import { getMyJoinedEvents } from "@/services/events";
import {
  cn,
  formatEventDateTime,
  getCategoryBadgeClass,
} from "@/lib/utils";
import { ProtectedRoute } from "@/components/shared/protected-route";
import { SafeImage } from "@/components/shared/safe-image";
import { EmptyState } from "@/components/shared/empty-state";
import { EventCardSkeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";

export default function JoinedEventsPage() {
  const [items, setItems] = React.useState<JoinedEventItem[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [sortOrder, setSortOrder] = React.useState<"asc" | "desc">("asc");
  const [nowMs] = React.useState(() => Date.now());

  const loadJoined = React.useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getMyJoinedEvents();
      setItems(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load your joined events."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    let active = true;
    getMyJoinedEvents()
      .then((data) => {
        if (!active) return;
        setItems(data);
        setError(null);
      })
      .catch((err) => {
        if (!active) return;
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load your joined events."
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const sortedItems = React.useMemo(() => {
    const copy = [...items];
    copy.sort((a, b) => {
      const timeA = new Date(a.event?.eventDate ?? a.joinedAt).getTime();
      const timeB = new Date(b.event?.eventDate ?? b.joinedAt).getTime();
      return sortOrder === "asc" ? timeA - timeB : timeB - timeA;
    });
    return copy;
  }, [items, sortOrder]);

  return (
    <ProtectedRoute>
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              My Participation
            </p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl dark:text-white">
              Joined Events
            </h1>
            <p className="mt-2 text-sm text-[#4B5563] sm:text-base dark:text-gray-400">
              Track all the community service events you have registered for.
            </p>
          </div>

          <div className="relative w-full sm:w-56">
            <ArrowUpDown className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as "asc" | "desc")}
              aria-label="Sort joined events by date"
              className="h-11 w-full rounded-xl border border-[#E5E7EB] bg-white pl-10 pr-4 text-sm text-[#111827] focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/25 dark:border-[#22352A] dark:bg-[#111C16] dark:text-gray-100"
            >
              <option value="asc">Event Date: Soonest</option>
              <option value="desc">Event Date: Latest</option>
            </select>
          </div>
        </div>

        <div className="mt-8">
          {loading ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 3 }).map((_, idx) => (
                <EventCardSkeleton key={idx} />
              ))}
            </div>
          ) : error ? (
            <EmptyState
              title="Could not load joined events"
              description={error}
              actionLabel="Retry"
              onAction={loadJoined}
            />
          ) : sortedItems.length === 0 ? (
            <EmptyState
              icon={<CalendarCheck className="h-7 w-7" />}
              title="No joined events yet"
              description="Discover upcoming community initiatives and join a volunteer team near you."
              actionLabel="Explore Upcoming Events"
              actionHref="/events"
            />
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {sortedItems.map((item) => {
                const ev = item.event;
                if (!ev) return null;
                const isPast = new Date(ev.eventDate).getTime() <= nowMs;

                return (
                  <article
                    key={item._id}
                    className="flex flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-sm dark:border-[#22352A] dark:bg-[#111C16]"
                  >
                    <div className="relative h-44 w-full overflow-hidden">
                      <SafeImage
                        src={ev.thumbnailImage}
                        alt={ev.title}
                        fallbackText={ev.eventType}
                        className="h-full w-full"
                      />
                      <div className="absolute left-3.5 top-3.5">
                        <span
                          className={cn(
                            "inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold",
                            getCategoryBadgeClass(ev.eventType)
                          )}
                        >
                          {ev.eventType}
                        </span>
                      </div>
                      <div className="absolute right-3.5 top-3.5">
                        <span
                          className={cn(
                            "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold shadow-xs",
                            isPast
                              ? "bg-gray-900/80 text-gray-200"
                              : "bg-emerald-600 text-white"
                          )}
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          {isPast ? "Completed" : "Registered"}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div className="space-y-2.5">
                        <h2 className="line-clamp-2 text-lg font-bold text-[#111827] dark:text-white">
                          {ev.title}
                        </h2>
                        <div className="space-y-1.5 text-xs text-[#4B5563] dark:text-gray-400">
                          <p className="flex items-center gap-2">
                            <Calendar className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                            {formatEventDateTime(ev.eventDate)}
                          </p>
                          <p className="flex items-center gap-2">
                            <MapPin className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                            <span className="truncate">{ev.location}</span>
                          </p>
                        </div>
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-[#E5E7EB] pt-4 dark:border-[#22352A]">
                        <span className="text-xs text-[#4B5563] dark:text-gray-400">
                          By {ev.organizerName}
                        </span>
                        <Link href={`/events/${ev._id}`}>
                          <Button variant="secondary" size="sm">
                            View Event
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </ProtectedRoute>
  );
}
