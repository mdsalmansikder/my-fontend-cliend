"use client";

import * as React from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  HandHeart,
  MapPin,
  UserMinus,
  Users,
} from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { useSession } from "@/lib/auth-client";
import type { EventItem, EventParticipant } from "@/types";
import {
  getEventById,
  getEventParticipants,
  joinEvent,
  leaveEvent,
} from "@/services/events";
import {
  cn,
  formatEventDate,
  formatEventTime,
  getCategoryBadgeClass,
} from "@/lib/utils";
import { SafeImage } from "@/components/shared/safe-image";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/shared/empty-state";

function EventDetailsContent() {
  const params = useParams<{ id: string }>();
  const eventId = params?.id;
  const router = useRouter();
  const { data: session } = useSession();

  const [event, setEvent] = React.useState<EventItem | null>(null);
  const [participants, setParticipants] = React.useState<EventParticipant[]>(
    []
  );
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [joining, setJoining] = React.useState(false);
  const [leaving, setLeaving] = React.useState(false);
  const [nowMs] = React.useState(() => Date.now());

  React.useEffect(() => {
    if (!eventId) return;
    let active = true;

    Promise.all([
      getEventById(eventId),
      getEventParticipants(eventId).catch(() => []),
    ])
      .then(([eventData, participantsData]) => {
        if (!active) return;
        setEvent(eventData);
        setParticipants(participantsData);
        setError(null);
      })
      .catch((err) => {
        if (!active) return;
        setError(
          err instanceof Error ? err.message : "Failed to load event details."
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [eventId]);

  const userEmail = session?.user?.email?.toLowerCase();
  const hasJoined = React.useMemo(() => {
    if (!userEmail) return false;
    return participants.some((p) => p.userEmail.toLowerCase() === userEmail);
  }, [participants, userEmail]);

  const handleJoin = async () => {
    if (!session?.user) {
      toast.info("Please sign in to join this event.");
      router.push(`/login?redirect=${encodeURIComponent(`/events/${eventId}`)}`);
      return;
    }

    if (hasJoined) {
      toast.info("You have already joined this event.");
      return;
    }

    try {
      setJoining(true);
      const newParticipant = await joinEvent(eventId);
      setParticipants((prev) => [newParticipant, ...prev]);
      setEvent((prev) =>
        prev
          ? { ...prev, participantsCount: (prev.participantsCount ?? 0) + 1 }
          : prev
      );
      toast.success("You have successfully joined this event!");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Could not join event."
      );
    } finally {
      setJoining(false);
    }
  };

  const handleLeave = async () => {
    const email = session?.user?.email?.toLowerCase();
    if (!session?.user || !email) {
      toast.info("Please sign in to manage your registration.");
      router.push(`/login?redirect=${encodeURIComponent(`/events/${eventId}`)}`);
      return;
    }

    try {
      setLeaving(true);
      const result = await leaveEvent(eventId);
      setParticipants((prev) =>
        prev.filter((p) => p.userEmail.toLowerCase() !== email)
      );
      setEvent((prev) =>
        prev ? { ...prev, participantsCount: result.participantsCount } : prev
      );
      toast.success("You have left this event.");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Could not leave event."
      );
    } finally {
      setLeaving(false);
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <Skeleton className="mb-6 h-8 w-36" />
        <Skeleton className="h-72 w-full rounded-3xl sm:h-96" />
        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            <Skeleton className="h-10 w-3/4" />
            <Skeleton className="h-28 w-full" />
          </div>
          <Skeleton className="h-64 w-full rounded-2xl" />
        </div>
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <EmptyState
          title="Event not found"
          description={
            error || "This event may have been removed or is unavailable."
          }
          actionLabel="Back to Upcoming Events"
          actionHref="/events"
        />
      </div>
    );
  }

  const isPast = new Date(event.eventDate).getTime() <= nowMs;
  const participantCount = Math.max(
    event.participantsCount ?? 0,
    participants.length
  );

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/events"
        className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-[#4B5563] transition-colors hover:text-[#14532D] dark:text-gray-400 dark:hover:text-emerald-400"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Upcoming Events
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
      >
        {/* Banner */}
        <div className="relative h-64 w-full overflow-hidden rounded-3xl border border-[#E5E7EB] sm:h-96 dark:border-[#22352A]">
          <SafeImage
            src={event.thumbnailImage}
            alt={event.title}
            fallbackText={event.eventType}
            className="h-full w-full"
          />
          <div className="absolute left-5 top-5">
            <span
              className={cn(
                "inline-flex items-center rounded-full border px-3.5 py-1.5 text-xs font-bold shadow-xs",
                getCategoryBadgeClass(event.eventType)
              )}
            >
              {event.eventType}
            </span>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          {/* Left: Details & Volunteers */}
          <div className="space-y-8 lg:col-span-2">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl dark:text-white">
                {event.title}
              </h1>

              <div className="mt-5 flex flex-wrap gap-4 text-sm text-[#4B5563] dark:text-gray-300">
                <span className="inline-flex items-center gap-2 rounded-xl bg-[#F2F4F1] px-3.5 py-2 dark:bg-[#18271F]">
                  <Calendar className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  {formatEventDate(event.eventDate)}
                </span>
                <span className="inline-flex items-center gap-2 rounded-xl bg-[#F2F4F1] px-3.5 py-2 dark:bg-[#18271F]">
                  <Clock className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  {formatEventTime(event.eventDate)}
                </span>
                <span className="inline-flex items-center gap-2 rounded-xl bg-[#F2F4F1] px-3.5 py-2 dark:bg-[#18271F]">
                  <MapPin className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  {event.location}
                </span>
              </div>
            </div>

            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 dark:border-[#22352A] dark:bg-[#111C16]">
              <h2 className="text-lg font-bold text-[#111827] dark:text-white">
                About this Event
              </h2>
              <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-[#4B5563] sm:text-base dark:text-gray-300">
                {event.description}
              </p>
            </div>

            {/* Volunteers List */}
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 dark:border-[#22352A] dark:bg-[#111C16]">
              <div className="flex items-center justify-between">
                <h2 className="flex items-center gap-2 text-lg font-bold text-[#111827] dark:text-white">
                  <Users className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                  Volunteers Joined ({participantCount})
                </h2>
              </div>

              {participants.length === 0 ? (
                <p className="mt-3 text-sm text-[#4B5563] dark:text-gray-400">
                  Be the first volunteer to join this community initiative!
                </p>
              ) : (
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {participants.map((p) => (
                    <div
                      key={p._id}
                      className="flex items-center gap-3 rounded-xl border border-[#E5E7EB] bg-[#FAF9F6] p-3 dark:border-[#22352A] dark:bg-[#0B120E]"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#14532D] text-xs font-bold text-white dark:bg-emerald-500 dark:text-emerald-950">
                        {(p.userName || p.userEmail).charAt(0).toUpperCase()}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-[#111827] dark:text-gray-100">
                          {p.userName || "Volunteer"}
                        </p>
                        <p className="truncate text-xs text-[#4B5563] dark:text-gray-400">
                          Joined {formatEventDate(p.joinedAt)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right: Organizer & Join Card */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm dark:border-[#22352A] dark:bg-[#111C16]">
              <h2 className="text-sm font-bold uppercase tracking-wider text-[#4B5563] dark:text-gray-400">
                Organized By
              </h2>
              <div className="mt-4 flex items-center gap-3.5">
                {event.organizerPhoto ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={event.organizerPhoto}
                    alt={event.organizerName}
                    className="h-12 w-12 rounded-full object-cover border border-[#E5E7EB] dark:border-[#22352A]"
                  />
                ) : (
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#14532D] text-base font-bold text-white dark:bg-emerald-500 dark:text-emerald-950">
                    {(event.organizerName || "O").charAt(0).toUpperCase()}
                  </span>
                )}
                <div className="min-w-0">
                  <p className="truncate text-base font-bold text-[#111827] dark:text-white">
                    {event.organizerName || "Community Organizer"}
                  </p>
                  <p className="truncate text-xs text-[#4B5563] dark:text-gray-400">
                    {event.organizerEmail}
                  </p>
                </div>
              </div>

              <div className="mt-6 border-t border-[#E5E7EB] pt-5 dark:border-[#22352A]">
                <div className="mb-4 flex items-center justify-between text-sm">
                  <span className="text-[#4B5563] dark:text-gray-400">
                    Participants
                  </span>
                  <span className="font-bold text-[#111827] dark:text-white">
                    {participantCount} volunteers
                  </span>
                </div>

                {hasJoined ? (
                  <div className="space-y-2.5">
                    <Button
                      variant="secondary"
                      className="w-full cursor-default text-emerald-700 dark:text-emerald-300"
                      disabled
                    >
                      <CheckCircle2 className="h-4.5 w-4.5" />
                      Already Joined
                    </Button>
                    {!isPast && (
                      <Button
                        variant="outline"
                        className="w-full"
                        onClick={handleLeave}
                        isLoading={leaving}
                      >
                        <UserMinus className="h-4.5 w-4.5" />
                        Leave Event
                      </Button>
                    )}
                  </div>
                ) : isPast ? (
                  <Button variant="secondary" className="w-full" disabled>
                    Event Has Ended
                  </Button>
                ) : (
                  <Button
                    variant="primary"
                    size="lg"
                    className="w-full"
                    onClick={handleJoin}
                    isLoading={joining}
                  >
                    <HandHeart className="h-4.5 w-4.5" />
                    Join Event
                  </Button>
                )}

                {!session?.user && !isPast && (
                  <p className="mt-2.5 text-center text-xs text-[#4B5563] dark:text-gray-400">
                    Sign in required to reserve your volunteer spot.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function EventDetailsPage() {
  return (
    <React.Suspense
      fallback={
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
          <Skeleton className="mb-6 h-8 w-36" />
          <Skeleton className="h-72 w-full rounded-3xl sm:h-96" />
        </div>
      }
    >
      <EventDetailsContent />
    </React.Suspense>
  );
}
