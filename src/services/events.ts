import { protectedRequest, publicRequest } from "./api";
import type {
  ApiResponse,
  EventItem,
  EventParticipant,
  EventType,
  JoinedEventItem,
  PaginationMeta,
} from "@/types";
import type { EventFormValues } from "@/schemas/event";

export interface ListEventsParams {
  page?: number;
  limit?: number;
  search?: string;
  eventType?: EventType | "All";
}

export async function getRecentEvents(): Promise<EventItem[]> {
  const res = await publicRequest<ApiResponse<EventItem[]>>({
    method: "GET",
    url: "/api/events/recent",
  });
  return res.data ?? [];
}

export async function getUpcomingEvents(params: ListEventsParams = {}): Promise<{
  events: EventItem[];
  meta: PaginationMeta;
}> {
  const query: Record<string, string | number> = {
    page: params.page ?? 1,
    limit: params.limit ?? 12,
  };

  if (params.search?.trim()) {
    query.search = params.search.trim();
  }
  if (params.eventType && params.eventType !== "All") {
    query.eventType = params.eventType;
  }

  const res = await publicRequest<ApiResponse<EventItem[]>>({
    method: "GET",
    url: "/api/events",
    params: query,
  });

  return {
    events: res.data ?? [],
    meta: res.meta ?? {
      page: 1,
      limit: 12,
      total: res.data?.length ?? 0,
      totalPages: 1,
    },
  };
}

export async function getEventById(id: string): Promise<EventItem> {
  const res = await publicRequest<ApiResponse<EventItem>>({
    method: "GET",
    url: `/api/events/${id}`,
  });
  return res.data;
}

export async function getEventParticipants(
  id: string
): Promise<EventParticipant[]> {
  const res = await publicRequest<ApiResponse<EventParticipant[]>>({
    method: "GET",
    url: `/api/events/${id}/participants`,
  });
  return res.data ?? [];
}

export async function createEvent(input: EventFormValues): Promise<EventItem> {
  const res = await protectedRequest<ApiResponse<EventItem>>({
    method: "POST",
    url: "/api/events",
    data: {
      ...input,
      eventDate: new Date(input.eventDate).toISOString(),
    },
  });
  return res.data;
}

export async function updateEvent(
  id: string,
  input: Partial<EventFormValues>
): Promise<EventItem> {
  const payload = {
    ...input,
    ...(input.eventDate
      ? { eventDate: new Date(input.eventDate).toISOString() }
      : {}),
  };

  const res = await protectedRequest<ApiResponse<EventItem>>({
    method: "PUT",
    url: `/api/events/${id}`,
    data: payload,
  });
  return res.data;
}

export async function deleteEvent(id: string): Promise<void> {
  await protectedRequest<ApiResponse<unknown>>({
    method: "DELETE",
    url: `/api/events/${id}`,
  });
}

export async function getMyCreatedEvents(): Promise<EventItem[]> {
  const res = await protectedRequest<ApiResponse<EventItem[]>>({
    method: "GET",
    url: "/api/events/my-events",
  });
  return res.data ?? [];
}

export async function joinEvent(id: string): Promise<EventParticipant> {
  const res = await protectedRequest<ApiResponse<EventParticipant>>({
    method: "POST",
    url: `/api/events/${id}/join`,
  });
  return res.data;
}

export interface LeaveEventResult {
  eventId: string;
  participantsCount: number;
}

export async function leaveEvent(id: string): Promise<LeaveEventResult> {
  const res = await protectedRequest<ApiResponse<LeaveEventResult>>({
    method: "DELETE",
    url: `/api/events/${id}/leave`,
  });
  return res.data;
}

export async function getMyJoinedEvents(): Promise<JoinedEventItem[]> {
  const res = await protectedRequest<ApiResponse<JoinedEventItem[]>>({
    method: "GET",
    url: "/api/participants/my-events",
  });
  return res.data ?? [];
}
