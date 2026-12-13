import { apiFetch } from "@/lib/api/client";
import type { ApiEnvelope } from "@/lib/api/api.types";
import type {
  ForumRecommendation,
  TopicRecommendation,
  WriterRecommendation,
} from "./recommendations.types";

/**
 * Mengambil rekomendasi topik populer (GET /proxy/topics/recommendations).
 */
export async function getTopicRecommendations(): Promise<
  ApiEnvelope<TopicRecommendation[]>
> {
  return apiFetch<TopicRecommendation[]>("/proxy/topics/recommendations", {
    method: "GET",
  });
}

/**
 * Mengambil rekomendasi penulis terpopuler (GET /proxy/profiles/recommendations).
 */
export async function getWriterRecommendations(): Promise<
  ApiEnvelope<WriterRecommendation[]>
> {
  return apiFetch<WriterRecommendation[]>("/proxy/profiles/recommendations", {
    method: "GET",
  });
}

/**
 * Mengambil rekomendasi komunitas aktif (GET /proxy/forums/recommendations).
 */
export async function getForumRecommendations(): Promise<
  ApiEnvelope<ForumRecommendation[]>
> {
  return apiFetch<ForumRecommendation[]>(
    "/proxy/forums/recommendations",
    {
      method: "GET",
    }
  );
}

/**
 * Kumpulan fungsi klien API untuk mengambil data rekomendasi topik, penulis, dan komunitas.
 */
export const recommendationsApi = {
  getTopicRecommendations,
  getWriterRecommendations,
  getForumRecommendations,
};

