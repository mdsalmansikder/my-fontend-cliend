"use client";

import * as React from "react";
import Link from "next/link";
import {
  Calendar,
  CalendarPlus,
  ExternalLink,
  MapPin,
  Pencil,
  Trash2,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import type { EventItem } from "@/types";
import type { EventFormValues } from "@/schemas/event";
import {
  deleteEvent,
  getMyCreatedEvents,
  updateEvent,
} from "@/services/events";
import {
  cn,
  formatEventDateTime,
  getCategoryBadgeClass,
  toDateTimeLocalValue,
} from "@/lib/utils";
import { ProtectedRoute } from "@/components/shared/protected-route";
import { SafeImage } from "@/components/shared/safe-image";
import { EmptyState } from "@/components/shared/empty-state";
import { EventForm } from "@/components/forms/event-form";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { EventCardSkeleton } from "@/components/ui/skeleton";

export default function ManageEventsPage() {
  const [events, setEvents] = React.useState<EventItem[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  const [editingEvent, setEditingEvent] = React.useState<EventItem | null>(
    null
  );
  const [deletingEvent, setDeletingEvent] = React.useState<EventItem | null>(
    null
  );
  const [isDeleting, setIsDeleting] = React.useState(false);

  const loadMyEvents = React.useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getMyCreatedEvents();
      setEvents(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load your created events."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    let active = true;
    getMyCreatedEvents()
      .then((data) => {
        if (!active) return;
        setEvents(data);
        setError(null);
      })
      .catch((err) => {
        if (!active) return;
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load your created events."
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleUpdate = async (values: EventFormValues) => {
    if (!editingEvent) return;
    try {
      const updated = await updateEvent(editingEvent._id, values);
      setEvents((prev) =>
        prev.map((ev) => (ev._id === updated._id ? updated : ev))
      );
      toast.success("Event updated successfully!");
      setEditingEvent(null);
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to update event."
      );
    }
  };

  const handleDelete = async () => {
    if (!deletingEvent) return;
    try {
      setIsDeleting(true);
      await deleteEvent(deletingEvent._id);
      setEvents((prev) => prev.filter((ev) => ev._id !== deletingEvent._id));
      toast.success("Event deleted successfully.");
      setDeletingEvent(null);
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to delete event."
      );
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <ProtectedRoute>
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              Organizer Dashboard
            </p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl dark:text-white">
              Manage Events
            </h1>
            <p className="mt-2 text-sm text-[#4B5563] sm:text-base dark:text-gray-400">
              Review, update, or remove the community events you have organized.
            </p>
          </div>
          <Link href="/create-event">
            <Button variant="primary">
              <CalendarPlus className="h-4 w-4" />
              Create New Event
            </Button>
          </Link>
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
              title="Could not load your events"
              description={error}
              actionLabel="Retry"
              onAction={loadMyEvents}
            />
          ) : events.length === 0 ? (
            <EmptyState
              icon={<CalendarPlus className="h-7 w-7" />}
              title="You haven't created any events yet"
              description="Start your first community initiative and invite volunteers to participate."
              actionLabel="Create an Event"
              actionHref="/create-event"
            />
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {events.map((event) => (
                <article
                  key={event._id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-sm dark:border-[#22352A] dark:bg-[#111C16]"
                >
                  <div className="relative h-44 w-full overflow-hidden">
                    <SafeImage
                      src={event.thumbnailImage}
                      alt={event.title}
                      fallbackText={event.eventType}
                      className="h-full w-full"
                    />
                    <div className="absolute left-3.5 top-3.5">
                      <span
                        className={cn(
                          "inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold",
                          getCategoryBadgeClass(event.eventType)
                        )}
                      >
                        {event.eventType}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div className="space-y-2.5">
                      <h2 className="line-clamp-2 text-lg font-bold text-[#111827] dark:text-white">
                        {event.title}
                      </h2>
                      <div className="space-y-1.5 text-xs text-[#4B5563] dark:text-gray-400">
                        <p className="flex items-center gap-2">
                          <Calendar className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                          {formatEventDateTime(event.eventDate)}
                        </p>
                        <p className="flex items-center gap-2">
                          <MapPin className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                          <span className="truncate">{event.location}</span>
                        </p>
                        <p className="flex items-center gap-2">
                          <Users className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                          {event.participantsCount ?? 0} volunteers joined
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#E5E7EB] pt-4 dark:border-[#22352A]">
                      <Link href={`/events/${event._id}`} className="flex-1">
                        <Button
                          variant="secondary"
                          size="sm"
                          className="w-full"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          View
                        </Button>
                      </Link>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setEditingEvent(event)}
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        Edit
                      </Button>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => setDeletingEvent(event)}
                        aria-label={`Delete ${event.title}`}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        {/* Edit Event Modal */}
        <Modal
          open={Boolean(editingEvent)}
          onClose={() => setEditingEvent(null)}
          title="Update Event"
          description="Modify event details and save your changes."
          className="max-w-2xl"
        >
          {editingEvent && (
            <EventForm
              mode="edit"
              defaultValues={{
                title: editingEvent.title,
                description: editingEvent.description,
                eventType: editingEvent.eventType,
                thumbnailImage: editingEvent.thumbnailImage,
                location: editingEvent.location,
                eventDate: toDateTimeLocalValue(editingEvent.eventDate),
              }}
              onSubmit={handleUpdate}
              onCancel={() => setEditingEvent(null)}
            />
          )}
        </Modal>

        {/* Delete Confirmation Modal */}
        <Modal
          open={Boolean(deletingEvent)}
          onClose={() => !isDeleting && setDeletingEvent(null)}
          title="Delete Event"
          description="This action cannot be undone. All participant registrations for this event will be removed."
        >
          {deletingEvent && (
            <div className="space-y-5">
              <div className="rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-800 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200">
                Are you sure you want to delete{" "}
                <span className="font-bold">{deletingEvent.title}</span>?
              </div>
              <div className="flex justify-end gap-3">
                <Button
                  variant="outline"
                  onClick={() => setDeletingEvent(null)}
                  disabled={isDeleting}
                >
                  Cancel
                </Button>
                <Button
                  variant="danger"
                  onClick={handleDelete}
                  isLoading={isDeleting}
                >
                  Delete Event
                </Button>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </ProtectedRoute>
  );
}
