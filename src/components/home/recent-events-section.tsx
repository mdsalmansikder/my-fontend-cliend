"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, CalendarPlus } from "lucide-react";
import type { EventItem } from "@/types";
import { getRecentEvents } from "@/services/events";
import { EventCard } from "@/components/events/event-card";
import { EventCardSkeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";

export function RecentEventsSection() {
  const [events, setEvents] = React.useState<EventItem[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  const loadEvents = React.useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getRecentEvents();
      setEvents(data.slice(0, 6));
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load recent upcoming events."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    let active = true;
    getRecentEvents()
      .then((data) => {
        if (!active) return;
        setEvents(data.slice(0, 6));
        setError(null);
      })
      .catch((err) => {
        if (!active) return;
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load recent upcoming events."
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="bg-[#F2F4F1]/70 py-16 sm:py-20 dark:bg-[#0E1812]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              Get Involved
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl dark:text-white">
              Recent Upcoming Events
            </h2>
            <p className="mt-2 text-sm text-[#4B5563] sm:text-base dark:text-gray-400">
              Join neighbors and volunteers in upcoming social impact drives
              near you.
            </p>
          </div>

          <Link href="/events">
            <Button variant="outline" size="md">
              View All Events
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        <div className="mt-10">
          {loading ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, idx) => (
                <EventCardSkeleton key={idx} />
              ))}
            </div>
          ) : error ? (
            <EmptyState
              title="Could not load upcoming events"
              description={error}
              actionLabel="Try Again"
              onAction={loadEvents}
            />
          ) : events.length === 0 ? (
            <EmptyState
              icon={<CalendarPlus className="h-7 w-7" />}
              title="No upcoming events yet"
              description="Be the first to organize a community service event and invite volunteers to join."
              actionLabel="Create an Event"
              actionHref="/create-event"
            />
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {events.map((event, idx) => (
                <EventCard
                  key={event._id}
                  event={event}
                  showOrganizer={false}
                  index={idx}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
