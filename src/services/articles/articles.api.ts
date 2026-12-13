import { apiFetch } from "@/lib/api/client";
import type { ApiEnvelope } from "@/lib/api/api.types";
import { aiAssist } from "@/services/ai/ai.api";
import type {
  Article,
  ArticleComment,
  ArticleDetailData,
  ArticleFeedItem,
  CreateArticlePayload,
  CreateCommentPayload,
  ListArticleFeedParams,
  ListMyArticlesParams,
  MyArticlesListData,
  ToggleBookmarkResult,
  ToggleLikeResult,
  UpdateArticlePayload,
  UploadedArticleImageData,
} from "./articles.types";

/**
 * Membuat draft artikel baru (POST /proxy/articles).
 */
export async function createArticle(
  payload: CreateArticlePayload = {}
): Promise<ApiEnvelope<Article>> {
  return apiFetch<Article>("/proxy/articles", {
    method: "POST",
    body: payload,
  });
}

/**
 * Mengambil detail artikel berdasarkan ID (GET /proxy/articles/:id).
 */
export async function getArticle(id: string): Promise<ApiEnvelope<Article>> {
  return apiFetch<Article>(`/proxy/articles/${encodeURIComponent(id)}`, {
    method: "GET",
  });
}

/**
 * Memperbarui sebagian data artikel milik sendiri (PATCH /proxy/articles/:id).
 */
export async function updateArticle(
  id: string,
  payload: UpdateArticlePayload
): Promise<ApiEnvelope<Article>> {
  return apiFetch<Article>(`/proxy/articles/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: payload,
  });
}

/**
 * Mempublikasikan artikel milik sendiri (POST /proxy/articles/:id/publish).
 */
export async function publishArticle(
  id: string
): Promise<ApiEnvelope<Article>> {
  return apiFetch<Article>(
    `/proxy/articles/${encodeURIComponent(id)}/publish`,
    {
      method: "POST",
    }
  );
}

/**
 * Membatalkan publikasi artikel milik sendiri (POST /proxy/articles/:id/unpublish).
 */
export async function unpublishArticle(
  id: string
): Promise<ApiEnvelope<Article>> {
  return apiFetch<Article>(
    `/proxy/articles/${encodeURIComponent(id)}/unpublish`,
    {
      method: "POST",
    }
  );
}

/**
 * Menghapus artikel milik sendiri (DELETE /proxy/articles/:id).
 */
export async function deleteArticle(
  id: string
): Promise<ApiEnvelope<null>> {
  return apiFetch<null>(`/proxy/articles/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}

/**
 * Mengambil daftar artikel milik pengguna yang sedang login (GET /proxy/articles/me).
 */
export async function listMyArticles(
  params?: ListMyArticlesParams
): Promise<ApiEnvelope<MyArticlesListData>> {
  const searchParams = new URLSearchParams();
  if (params?.status) {
    searchParams.set("status", params.status);
  }
  if (typeof params?.limit === "number") {
    searchParams.set("limit", String(params.limit));
  }
  if (params?.cursor) {
    searchParams.set("cursor", params.cursor);
  }

  const queryString = searchParams.toString();
  const path = queryString
    ? `/proxy/articles/me?${queryString}`
    : "/proxy/articles/me";

  return apiFetch<MyArticlesListData>(path, {
    method: "GET",
  });
}

/**
 * Mengunggah file gambar artikel via multipart/form-data (POST /proxy/uploads/article-image).
 */
export async function uploadArticleImage(
  file: File
): Promise<ApiEnvelope<UploadedArticleImageData>> {
  const formData = new FormData();
  formData.append("file", file);

  return apiFetch<UploadedArticleImageData>("/proxy/uploads/article-image", {
    method: "POST",
    body: formData,
  });
}

export { aiAssist };

/** Kumpulan service API untuk pengelolaan artikel dan interaksi pembaca. */
export const articlesApi = {
  createArticle,
  getArticle,
  getArticleDetail,
  updateArticle,
  publishArticle,
  unpublishArticle,
  deleteArticle,
  listMyArticles,
  getArticleFeed,
  toggleArticleLike,
  toggleArticleBookmark,
  toggleProfileFollow,
  uploadArticleImage,
  aiAssist,
};

/**
 * Mengambil detail artikel publik lengkap (GET /proxy/articles/:id).
 */
export async function getArticleDetail(
  id: string,
  options?: { source?: "backend" | "mock" }
): Promise<ApiEnvelope<ArticleDetailData>> {
  const res = await apiFetch<ArticleDetailData>(
    `/proxy/articles/${encodeURIComponent(id)}`,
    {
      method: "GET",
      source: options?.source ?? "backend",
    }
  );

  const raw = res.data as unknown as Partial<ArticleDetailData>;
  const normalized: ArticleDetailData = {
    id: raw.id ?? id,
    title: raw.title ?? "",
    subtitle: raw.subtitle ?? null,
    coverImageUrl: raw.coverImageUrl ?? null,
    content: raw.content ?? { type: "doc", content: [] },
    excerpt: raw.excerpt ?? "",
    readingTimeMinutes: raw.readingTimeMinutes ?? 1,
    status: raw.status ?? "published",
    slug: raw.slug ?? null,
    publishedAt: raw.publishedAt ?? null,
    createdAt: raw.createdAt ?? new Date().toISOString(),
    updatedAt: raw.updatedAt ?? new Date().toISOString(),
    topic: raw.topic ?? "Umum",
    topicSlug: raw.topicSlug ?? null,
    author: {
      id: raw.author?.id ?? "",
      displayName: raw.author?.displayName ?? "Civitas Tel-U",
      avatarUrl: raw.author?.avatarUrl ?? null,
      username: raw.author?.username ?? null,
      avatarColor: raw.author?.avatarColor ?? "#E53E3E",
      bio: raw.author?.bio,
      faculty: raw.author?.faculty ?? null,
      major: raw.author?.major ?? null,
      generation: raw.author?.generation ?? null,
      website: raw.author?.website ?? null,
      github: raw.author?.github ?? null,
      linkedin: raw.author?.linkedin ?? null,
      isFollowing: raw.author?.isFollowing ?? false,
    },
    stats: raw.stats ?? {
      likesCount: 0,
      commentsCount: 0,
      repostsCount: 0,
      bookmarksCount: 0,
    },
    isLiked: raw.isLiked ?? false,
    isBookmarked: raw.isBookmarked ?? false,
    isReposted: raw.isReposted ?? false,
    comments: raw.comments ?? [],
  };

  return { ...res, data: normalized };
}

/**
 * Toggle suka artikel (POST /proxy/articles/:id/like).
 */
export async function toggleArticleLike(
  id: string
): Promise<ApiEnvelope<ToggleLikeResult>> {
  return apiFetch<ToggleLikeResult>(
    `/proxy/articles/${encodeURIComponent(id)}/like`,
    {
      method: "POST",
    }
  );
}

/**
 * Toggle bookmark artikel (POST /proxy/articles/:id/bookmark).
 */
export async function toggleArticleBookmark(
  id: string
): Promise<ApiEnvelope<ToggleBookmarkResult>> {
  return apiFetch<ToggleBookmarkResult>(
    `/proxy/articles/${encodeURIComponent(id)}/bookmark`,
    {
      method: "POST",
    }
  );
}

/**
 * Toggle follow profil penulis (POST /proxy/profiles/:id/follow).
 */
export async function toggleProfileFollow(
  profileId: string
): Promise<ApiEnvelope<{ isFollowing: boolean }>> {
  return apiFetch<{ isFollowing: boolean }>(
    `/proxy/profiles/${encodeURIComponent(profileId)}/follow`,
    {
      method: "POST",
    }
  );
}

/**
 * Mengambil daftar feed artikel publik untuk halaman Home dan Discover (GET /proxy/articles/feed).
 */
export async function getArticleFeed(
  params?: ListArticleFeedParams
): Promise<ApiEnvelope<ArticleFeedItem[]>> {
  const searchParams = new URLSearchParams();
  if (params?.topic) {
    searchParams.set("topic", params.topic);
  }
  if (typeof params?.limit === "number") {
    searchParams.set("limit", String(params.limit));
  }

  const queryString = searchParams.toString();
  const path = queryString
    ? `/proxy/articles/feed?${queryString}`
    : "/proxy/articles/feed";

  return apiFetch<ArticleFeedItem[]>(path, {
    method: "GET",
    source: params?.source ?? "backend",
  });
}

