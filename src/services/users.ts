import { protectedRequest } from "./api";
import type { ApiResponse, UserProfile } from "@/types";
import type { ProfileFormValues } from "@/schemas/profile";

export async function getMyProfile(): Promise<UserProfile> {
  const res = await protectedRequest<ApiResponse<UserProfile>>({
    method: "GET",
    url: "/api/users/me",
  });
  return res.data;
}

export async function updateMyProfile(
  input: Partial<ProfileFormValues>
): Promise<UserProfile> {
  const payload: Record<string, string> = {};
  if (input.name !== undefined) payload.name = input.name.trim();
  if (input.photoURL !== undefined && input.photoURL.trim() !== "") {
    payload.photoURL = input.photoURL.trim();
  }

  const res = await protectedRequest<ApiResponse<UserProfile>>({
    method: "PATCH",
    url: "/api/users/me",
    data: payload,
  });
  return res.data;
}
