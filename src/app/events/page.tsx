"use client";

import * as React from "react";
import { ArrowUpDown, CalendarPlus, Search, SlidersHorizontal } from "lucide-react";
import { EVENT_TYPES, type EventItem, type EventType } from "@/types";
import { getUpcomingEvents } from "@/services/events";
import { EventCard } from "@/components/events/event-card";
import { EventCardSkeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";

export default function EventsPage() {
  const [events, setEvents] = React.useState<EventItem[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  const [search, setSearch] = React.useState("");
  const [debouncedSearch, setDebouncedSearch] = React.useState("");
  const [selectedType, setSelectedType] = React.useState<EventType | "All">(
    "All"
  );
  const [sortOrder, setSortOrder] = React.useState<"asc" | "desc">("asc");
  const [page, setPage] = React.useState(1);
  const [totalPages, setTotalPages] = React.useState(1);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [search]);

  const fetchEvents = React.useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const { events: fetched, meta } = await getUpcomingEvents({
        page,
        limit: 12,
        search: debouncedSearch,
        eventType: selectedType,
      });

      const now = Date.now();
      const upcomingOnly = fetched.filter(
        (ev) => new Date(ev.eventDate).getTime() > now
      );

      setEvents(upcomingOnly);
      setTotalPages(Math.max(1, meta.totalPages));
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load upcoming events."
      );
    } finally {
      setLoading(false);
    }
  }, [page, debouncedSearch, selectedType]);

  React.useEffect(() => {
    let active = true;
    getUpcomingEvents({
      page,
      limit: 12,
      search: debouncedSearch,
      eventType: selectedType,
    })
      .then(({ events: fetched, meta }) => {
        if (!active) return;
        const now = Date.now();
        const upcomingOnly = fetched.filter(
          (ev) => new Date(ev.eventDate).getTime() > now
        );
        setEvents(upcomingOnly);
        setTotalPages(Math.max(1, meta.totalPages));
        setError(null);
      })
      .catch((err) => {
        if (!active) return;
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load upcoming events."
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [page, debouncedSearch, selectedType]);

  const sortedEvents = React.useMemo(() => {
    const copy = [...events];
    copy.sort((a, b) => {
      const diff =
        new Date(a.eventDate).getTime() - new Date(b.eventDate).getTime();
      return sortOrder === "asc" ? diff : -diff;
    });
    return copy;
  }, [events, sortOrder]);

  const handleResetFilters = () => {
    setSearch("");
    setDebouncedSearch("");
    setSelectedType("All");
    setSortOrder("asc");
    setPage(1);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      {/* Header */}
      <div className="max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
          Community Opportunities
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl dark:text-white">
          Upcoming Events
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563] sm:text-base dark:text-gray-400">
          Explore upcoming volunteer initiatives, filter by cause, and join
          neighbors making a difference.
        </p>
      </div>

      {/* Filters Bar */}
      <div className="mt-8 grid gap-3 rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-sm sm:grid-cols-2 lg:grid-cols-12 dark:border-[#22352A] dark:bg-[#111C16]">
        <div className="relative sm:col-span-2 lg:col-span-5">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search events by title..."
            aria-label="Search events by title"
            className="h-11 w-full rounded-xl border border-[#E5E7EB] bg-[#FAF9F6] pl-10 pr-4 text-sm text-[#111827] placeholder:text-gray-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/25 dark:border-[#22352A] dark:bg-[#0B120E] dark:text-gray-100"
          />
        </div>

        <div className="relative lg:col-span-4">
          <SlidersHorizontal className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <select
            value={selectedType}
            onChange={(e) => {
              setSelectedType(e.target.value as EventType | "All");
              setPage(1);
            }}
            aria-label="Filter by event type"
            className="h-11 w-full rounded-xl border border-[#E5E7EB] bg-[#FAF9F6] pl-10 pr-4 text-sm text-[#111827] focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/25 dark:border-[#22352A] dark:bg-[#0B120E] dark:text-gray-100"
          >
            <option value="All">All Categories</option>
            {EVENT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div className="relative lg:col-span-3">
          <ArrowUpDown className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value as "asc" | "desc")}
            aria-label="Sort by upcoming date"
            className="h-11 w-full rounded-xl border border-[#E5E7EB] bg-[#FAF9F6] pl-10 pr-4 text-sm text-[#111827] focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/25 dark:border-[#22352A] dark:bg-[#0B120E] dark:text-gray-100"
          >
            <option value="asc">Date: Soonest First</option>
            <option value="desc">Date: Furthest First</option>
          </select>
        </div>
      </div>

      {/* Results Grid */}
      <div className="mt-8">
        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, idx) => (
              <EventCardSkeleton key={idx} />
            ))}
          </div>
        ) : error ? (
          <EmptyState
            title="Unable to load events"
            description={error}
            actionLabel="Retry"
            onAction={fetchEvents}
          />
        ) : sortedEvents.length === 0 ? (
          <EmptyState
            icon={<CalendarPlus className="h-7 w-7" />}
            title="No matching upcoming events"
            description={
              debouncedSearch || selectedType !== "All"
                ? "Try clearing your search or selecting another category."
                : "There are no upcoming events scheduled right now. Why not start one?"
            }
            actionLabel={
              debouncedSearch || selectedType !== "All"
                ? "Reset Filters"
                : "Create an Event"
            }
            onAction={
              debouncedSearch || selectedType !== "All"
                ? handleResetFilters
                : undefined
            }
            actionHref={
              debouncedSearch || selectedType !== "All"
                ? undefined
                : "/create-event"
            }
          />
        ) : (
          <>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {sortedEvents.map((event, idx) => (
                <EventCard
                  key={event._id}
                  event={event}
                  showOrganizer
                  index={idx}
                />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="mt-10 flex items-center justify-center gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                >
                  Previous
                </Button>
                <span className="text-sm font-medium text-[#4B5563] dark:text-gray-400">
                  Page {page} of {totalPages}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                >
                  Next
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
