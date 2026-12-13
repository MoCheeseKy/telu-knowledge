import { apiFetch } from "@/lib/api/client";
import type { ApiEnvelope } from "@/lib/api/api.types";
import type {
  ForumPostDto,
  CreateForumPostPayload,
  UpdateForumPostPayload,
  ForumCommentDto,
  CreateForumCommentPayload,
  UpdateForumCommentPayload,
  RepostStatusDto,
  UserRepostItemDto,
  CreateCommunityPayload,
  CommunityItemDto,
  PostLikeStatusDto,
} from "./community-posts.types";

/**
 * Membuat postingan baru di sebuah forum.
 * `forumId` menerima UUID forum maupun slug (backend yang me-resolve).
 */
export async function createForumPost(
  forumId: string,
  payload: CreateForumPostPayload
): Promise<ApiEnvelope<ForumPostDto>> {
  return apiFetch<ForumPostDto>(
    `/proxy/forums/${encodeURIComponent(forumId)}/posts`,
    {
      method: "POST",
      body: payload,
    }
  );
}

/** Mengambil daftar postingan dalam satu forum (urut terbaru lebih dulu). */
export async function listForumPosts(
  forumId: string
): Promise<ApiEnvelope<ForumPostDto[]>> {
  return apiFetch<ForumPostDto[]>(
    `/proxy/forums/${encodeURIComponent(forumId)}/posts`,
    {
      method: "GET",
    }
  );
}

/** Mengambil detail satu postingan berdasarkan ID. */
export async function getForumPostDetail(
  postId: string
): Promise<ApiEnvelope<ForumPostDto>> {
  return apiFetch<ForumPostDto>(
    `/proxy/forum-posts/${encodeURIComponent(postId)}`,
    {
      method: "GET",
    }
  );
}

/** Memperbarui postingan milik pengguna yang sedang login. */
export async function updateForumPost(
  postId: string,
  payload: UpdateForumPostPayload
): Promise<ApiEnvelope<ForumPostDto>> {
  return apiFetch<ForumPostDto>(
    `/proxy/forum-posts/${encodeURIComponent(postId)}`,
    {
      method: "PATCH",
      body: payload,
    }
  );
}

/** Menghapus postingan milik pengguna yang sedang login. */
export async function deleteForumPost(
  postId: string
): Promise<ApiEnvelope<null>> {
  return apiFetch<null>(
    `/proxy/forum-posts/${encodeURIComponent(postId)}`,
    {
      method: "DELETE",
    }
  );
}

/** Mengambil seluruh postingan forum lintas forum untuk halaman feed. */
export async function listAllForumPosts(): Promise<
  ApiEnvelope<ForumPostDto[]>
> {
  return apiFetch<ForumPostDto[]>("/proxy/forum-posts", {
    method: "GET",
  });
}

/** Komentar forum masih dilayani mock server (backend belum punya endpoint). */
export async function getForumPostComments(
  postId: string
): Promise<ApiEnvelope<ForumCommentDto[]>> {
  return apiFetch<ForumCommentDto[]>(
    `/proxy/forum-posts/${encodeURIComponent(postId)}/comments`,
    {
      method: "GET",
      source: "mock",
    }
  );
}

export async function createForumComment(
  postId: string,
  payload: CreateForumCommentPayload
): Promise<ApiEnvelope<ForumCommentDto>> {
  return apiFetch<ForumCommentDto>(
    `/proxy/forum-posts/${encodeURIComponent(postId)}/comments`,
    {
      method: "POST",
      body: payload,
      source: "mock",
    }
  );
}

export async function updateForumComment(
  postId: string,
  commentId: string,
  payload: UpdateForumCommentPayload
): Promise<ApiEnvelope<ForumCommentDto>> {
  return apiFetch<ForumCommentDto>(
    `/proxy/forum-posts/${encodeURIComponent(postId)}/comments/${encodeURIComponent(
      commentId
    )}`,
    {
      method: "PATCH",
      body: payload,
      source: "mock",
    }
  );
}

export async function deleteForumComment(
  postId: string,
  commentId: string
): Promise<ApiEnvelope<null>> {
  return apiFetch<null>(
    `/proxy/forum-posts/${encodeURIComponent(postId)}/comments/${encodeURIComponent(
      commentId
    )}`,
    {
      method: "DELETE",
      source: "mock",
    }
  );
}

export async function toggleForumPostRepost(
  postId: string
): Promise<ApiEnvelope<RepostStatusDto>> {
  return apiFetch<RepostStatusDto>(
    `/proxy/forum-posts/${encodeURIComponent(postId)}/repost`,
    { method: "POST", source: "mock" }
  );
}

export async function getForumPostRepostStatus(
  postId: string
): Promise<ApiEnvelope<RepostStatusDto>> {
  return apiFetch<RepostStatusDto>(
    `/proxy/forum-posts/${encodeURIComponent(postId)}/repost/status`,
    { method: "GET", source: "mock" }
  );
}

export async function listUserReposts(
  userId: string
): Promise<ApiEnvelope<UserRepostItemDto[]>> {
  return apiFetch<UserRepostItemDto[]>(
    `/proxy/profiles/${encodeURIComponent(userId)}/reposts`,
    { method: "GET", source: "mock" }
  );
}

export async function createCommunity(
  payload: CreateCommunityPayload
): Promise<ApiEnvelope<CommunityItemDto>> {
  return apiFetch<CommunityItemDto>("/proxy/communities", {
    method: "POST",
    body: payload,
    source: "mock",
  });
}

export async function listCommunities(): Promise<
  ApiEnvelope<CommunityItemDto[]>
> {
  return apiFetch<CommunityItemDto[]>("/proxy/communities", {
    method: "GET",
    source: "mock",
  });
}

export async function toggleForumPostLike(
  postId: string
): Promise<ApiEnvelope<PostLikeStatusDto>> {
  return apiFetch<PostLikeStatusDto>(
    `/proxy/forum-posts/${encodeURIComponent(postId)}/like`,
    { method: "POST", source: "mock" }
  );
}

export const communityPostsApi = {
  createForumPost,
  listForumPosts,
  listAllForumPosts,
  getForumPostDetail,
  updateForumPost,
  deleteForumPost,
  getForumPostComments,
  createForumComment,
  updateForumComment,
  deleteForumComment,
  toggleForumPostRepost,
  getForumPostRepostStatus,
  listUserReposts,
  createCommunity,
  listCommunities,
  toggleForumPostLike,
};
