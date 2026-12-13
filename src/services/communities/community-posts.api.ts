import { apiFetch } from "@/lib/api/client";
import type { ApiEnvelope } from "@/lib/api/api.types";
import type {
  CommunityPostDto,
  CreateCommunityPostPayload,
  UpdateCommunityPostPayload,
  ForumCommentDto,
  CreateForumCommentPayload,
  UpdateForumCommentPayload,
  RepostStatusDto,
  UserRepostItemDto,
  CreateCommunityPayload,
  CommunityItemDto,
  PostLikeStatusDto,
} from "./community-posts.types";

type RawForumPost = CommunityPostDto & {
  forumId?: string;
  forumName?: string | null;
};

type RawForum = {
  id: string;
  creatorId?: string;
  creator_id?: string;
  name: string;
  slug: string;
  description: string;
  category?: string;
  visibility?: "publik" | "terbatas" | "privat";
  avatarUrl?: string | null;
  avatar_url?: string | null;
  avatarColor?: string;
  avatar_color?: string;
  bannerUrl?: string | null;
  banner_url?: string | null;
  memberCount?: number;
  member_count?: number;
  postCount?: number;
  post_count?: number;
  createdAt?: string;
  created_at?: string;
  updatedAt?: string;
  updated_at?: string;
};

function normalizeForumPost(post: RawForumPost): CommunityPostDto {
  return {
    ...post,
    communityId: post.communityId ?? post.forumId ?? "",
    communityName: post.communityName ?? post.forumName ?? null,
  };
}

function normalizeForumItem(forum: RawForum): CommunityItemDto {
  return {
    id: forum.id,
    creator_id: forum.creator_id ?? forum.creatorId,
    name: forum.name,
    slug: forum.slug,
    description: forum.description,
    category: forum.category,
    visibility: forum.visibility,
    avatar_url: forum.avatar_url ?? forum.avatarUrl ?? null,
    avatar_color: forum.avatar_color ?? forum.avatarColor,
    banner_url: forum.banner_url ?? forum.bannerUrl ?? null,
    member_count: forum.member_count ?? forum.memberCount,
    post_count: forum.post_count ?? forum.postCount,
    created_at: forum.created_at ?? forum.createdAt,
    updated_at: forum.updated_at ?? forum.updatedAt,
  };
}

export async function createCommunityPost(
  communityId: string,
  payload: CreateCommunityPostPayload
): Promise<ApiEnvelope<CommunityPostDto>> {
  const res = await apiFetch<RawForumPost>(
    `/proxy/forums/${encodeURIComponent(communityId)}/posts`,
    {
      method: "POST",
      body: payload,
    }
  );
  return { ...res, data: normalizeForumPost(res.data) };
}

export async function listCommunityPosts(
  communityId: string
): Promise<ApiEnvelope<CommunityPostDto[]>> {
  const res = await apiFetch<RawForumPost[]>(
    `/proxy/forums/${encodeURIComponent(communityId)}/posts`,
    {
      method: "GET",
    }
  );
  return { ...res, data: (res.data ?? []).map(normalizeForumPost) };
}

export async function getForumPostDetail(
  postId: string
): Promise<ApiEnvelope<CommunityPostDto>> {
  const res = await apiFetch<RawForumPost>(
    `/proxy/forum-posts/${encodeURIComponent(postId)}`,
    {
      method: "GET",
    }
  );
  return { ...res, data: normalizeForumPost(res.data) };
}

export async function getCommunityPost(
  _communityId: string,
  postId: string
): Promise<ApiEnvelope<CommunityPostDto>> {
  return getForumPostDetail(postId);
}

export async function updateCommunityPost(
  _communityId: string,
  postId: string,
  payload: UpdateCommunityPostPayload
): Promise<ApiEnvelope<CommunityPostDto>> {
  return updateForumPost(postId, payload);
}

export async function deleteCommunityPost(
  _communityId: string,
  postId: string
): Promise<ApiEnvelope<null>> {
  return deleteForumPost(postId);
}

export async function listAllForumPosts(): Promise<
  ApiEnvelope<CommunityPostDto[]>
> {
  const res = await apiFetch<RawForumPost[]>("/proxy/forum-posts", {
    method: "GET",
  });
  return { ...res, data: (res.data ?? []).map(normalizeForumPost) };
}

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

export async function updateForumPost(
  postId: string,
  payload: UpdateCommunityPostPayload
): Promise<ApiEnvelope<CommunityPostDto>> {
  const res = await apiFetch<RawForumPost>(
    `/proxy/forum-posts/${encodeURIComponent(postId)}`,
    {
      method: "PATCH",
      body: payload,
    }
  );
  return { ...res, data: normalizeForumPost(res.data) };
}

export async function getForumPostComments(
  postId: string
): Promise<ApiEnvelope<ForumCommentDto[]>> {
  return apiFetch<ForumCommentDto[]>(
    `/proxy/forum-posts/${encodeURIComponent(postId)}/comments`,
    {
      method: "GET",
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
    }
  );
}

export async function toggleForumPostRepost(
  postId: string
): Promise<ApiEnvelope<RepostStatusDto>> {
  return apiFetch<RepostStatusDto>(
    `/proxy/forum-posts/${encodeURIComponent(postId)}/repost`,
    { method: "POST" }
  );
}

export async function getForumPostRepostStatus(
  postId: string
): Promise<ApiEnvelope<RepostStatusDto>> {
  return apiFetch<RepostStatusDto>(
    `/proxy/forum-posts/${encodeURIComponent(postId)}/repost/status`,
    { method: "GET" }
  );
}

export async function listUserReposts(
  userId: string
): Promise<ApiEnvelope<UserRepostItemDto[]>> {
  return apiFetch<UserRepostItemDto[]>(
    `/proxy/profiles/${encodeURIComponent(userId)}/reposts`,
    { method: "GET" }
  );
}

export async function createCommunity(
  payload: CreateCommunityPayload
): Promise<ApiEnvelope<CommunityItemDto>> {
  const res = await apiFetch<{ forum?: RawForum } | RawForum>("/proxy/forums", {
    method: "POST",
    body: payload,
  });
  const raw =
    res.data && typeof res.data === "object" && "forum" in res.data && res.data.forum
      ? res.data.forum
      : (res.data as RawForum);
  return { ...res, data: normalizeForumItem(raw) };
}

export async function listCommunities(): Promise<
  ApiEnvelope<CommunityItemDto[]>
> {
  const res = await apiFetch<{ forums?: RawForum[] } | RawForum[]>(
    "/proxy/forums",
    {
      method: "GET",
    }
  );
  const rawList = Array.isArray(res.data)
    ? res.data
    : res.data?.forums ?? [];
  return { ...res, data: rawList.map(normalizeForumItem) };
}

export async function toggleForumPostLike(
  postId: string
): Promise<ApiEnvelope<PostLikeStatusDto>> {
  return apiFetch<PostLikeStatusDto>(
    `/proxy/forum-posts/${encodeURIComponent(postId)}/like`,
    { method: "POST" }
  );
}

export const communityPostsApi = {
  createCommunityPost,
  listCommunityPosts,
  listAllForumPosts,
  getCommunityPost,
  getForumPostDetail,
  updateCommunityPost,
  updateForumPost,
  deleteCommunityPost,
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
