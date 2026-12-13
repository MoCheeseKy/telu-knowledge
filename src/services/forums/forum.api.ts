import { apiFetch } from "@/lib/api/client";
import type { ApiEnvelope } from "@/lib/api/api.types";
import type { JoinedForum } from "./forum.types";
import type { JoinForumResult } from "./forum.types";

/**
 * Mengambil forum yang diikuti user (GET /proxy/forums/joined).
 */
export async function getJoinedForums(): Promise<ApiEnvelope<JoinedForum[]>> {
  return apiFetch<JoinedForum[]>("/proxy/forums/joined", {
    method: "GET",
    source: "backend",
  });
}

export async function joinForum(forumId: string): Promise<ApiEnvelope<JoinForumResult>> {
  return apiFetch<JoinForumResult>(
    `/proxy/forums/${encodeURIComponent(forumId)}/join`,
    { method: "POST" }
  );
}

export async function leaveForum(forumId: string): Promise<ApiEnvelope<JoinForumResult>> {
  return apiFetch<JoinForumResult>(
    `/proxy/forums/${encodeURIComponent(forumId)}/join`,
    { method: "DELETE" }
  );
}

export const forumApi = { getJoinedForums, joinForum, leaveForum };