import { publicRequest } from "./api";
import type { ApiResponse, PlatformStats } from "@/types";

/**
 * Real platform-wide counters shown on the homepage statistics band.
 */
export async function getPlatformStats(): Promise<PlatformStats> {
  const res = await publicRequest<ApiResponse<PlatformStats>>({
    method: "GET",
    url: "/api/stats",
  });
  return res.data;
}
