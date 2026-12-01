export const EVENT_TYPES = [
  "Cleanup",
  "Plantation",
  "Donation",
  "Education",
  "Healthcare",
  "Community",
  "Food Drive",
  "Disaster Relief",
] as const;

export type EventType = (typeof EVENT_TYPES)[number];

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  meta?: PaginationMeta;
}

export interface EventItem {
  _id: string;
  title: string;
  description: string;
  eventType: EventType;
  thumbnailImage: string;
  location: string;
  eventDate: string;
  organizerId: string;
  organizerEmail?: string;
  organizerName: string;
  organizerPhoto?: string;
  participantsCount: number;
  createdAt: string;
  updatedAt?: string;
}

export interface EventParticipant {
  _id: string;
  eventId: string;
  userId: string;
  userEmail: string;
  userName: string;
  joinedAt: string;
}

/**
 * Shape returned by `GET /api/participants/my-events`.
 * The embedded `event` uses the same projection as the event list endpoints.
 */
export interface JoinedEventItem {
  _id: string;
  joinedAt: string;
  event: EventItem;
}

export interface PlatformStats {
  totalEvents: number;
  upcomingEvents: number;
  completedActivities: number;
  activeVolunteers: number;
  communitiesReached: number;
}

export interface UserProfile {
  _id: string;
  authUserId: string;
  name: string;
  email: string;
  photoURL: string;
  createdAt: string;
  updatedAt: string;
  stats?: {
    joinedEventsCount: number;
    createdEventsCount: number;
  };
}
