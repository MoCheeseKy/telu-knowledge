/**
 * Informasi penulis postingan forum (respons backend: forum_posts.author).
 */
export interface ForumPostAuthor {
  id: string;
  displayName: string;
  avatarUrl: string | null;
  avatarColor: string;
  username: string | null;
  faculty?: string | null;
  major?: string | null;
  generation?: string | null;
}

/** Data postingan forum (bentuk `ForumPostDto` dari backend). */
export interface ForumPostDto {
  id: string;
  forumId: string;
  forumName: string | null;
  authorId: string;
  title: string;
  content: string;
  callout: string | null;
  coverImageUrl: string | null;
  imageCaption: string | null;
  flair: string | null;
  tags: string[];
  status: string;
  isHighlighted: boolean;
  score: number;
  likesCount: number;
  commentsCount: number;
  repostsCount: number;
  isReposted: boolean;
  isLiked: boolean;
  createdAt: string;
  updatedAt: string;
  author: ForumPostAuthor;
}

/** Payload untuk membuat postingan forum baru. */
export interface CreateForumPostPayload {
  title: string;
  content: string;
  flair?: string | null;
  tags?: string[];
  coverImageUrl?: string | null;
  imageCaption?: string | null;
}

/** Variabel mutasi untuk membuat postingan pada sebuah forum. */
export interface CreateForumPostVariables {
  forumId: string;
  payload: CreateForumPostPayload;
}

/**
 * Payload pembaruan parsial postingan: field yang tidak dikirim tidak diubah;
 * null eksplisit untuk menghapus coverImageUrl / imageCaption / flair.
 */
export type UpdateForumPostPayload = Partial<CreateForumPostPayload>;

/** Variabel mutasi untuk memperbarui postingan forum berdasarkan ID postingan. */
export interface UpdateForumPostVariables {
  postId: string;
  payload: UpdateForumPostPayload;
}

/** Variabel mutasi untuk menghapus postingan forum berdasarkan ID postingan. */
export interface DeleteForumPostVariables {
  postId: string;
}

export interface RepostStatusDto {
  isReposted: boolean;
  repostsCount: number;
}

export interface UserRepostItemDto {
  repostId: string;
  repostedAt: string;
  post: ForumPostDto;
}

export interface PostLikeStatusDto {
  isLiked: boolean;
  likesCount: number;
  score: number;
}

/** Informasi penulis komentar postingan forum (mock server: forum_comments). */
export interface ForumCommentAuthor {
  id: string;
  displayName: string;
  avatarUrl: string | null;
  avatarColor?: string;
  username: string | null;
  faculty?: string | null;
  major?: string | null;
  generation?: string | null;
}

/** Data komentar atau balasan pada postingan forum (mock server: forum_comments). */
export interface ForumCommentDto {
  id: string;
  postId: string;
  authorId: string;
  parentId: string | null;
  content: string;
  score: number;
  userVote: 1 | -1 | 0;
  createdAt: string;
  updatedAt: string;
  author: ForumCommentAuthor;
}

/** Payload untuk menambahkan komentar atau balasan baru pada postingan forum. */
export interface CreateForumCommentPayload {
  content: string;
  parentId?: string | null;
}

/** Payload untuk memperbarui isi komentar pada postingan forum. */
export interface UpdateForumCommentPayload {
  content: string;
}

/** Variabel mutasi untuk menambahkan komentar pada postingan forum. */
export interface CreateForumCommentVariables {
  postId: string;
  payload: CreateForumCommentPayload;
}

/** Variabel mutasi untuk memperbarui komentar pada postingan forum. */
export interface UpdateForumCommentVariables {
  postId: string;
  commentId: string;
  payload: UpdateForumCommentPayload;
}

/** Variabel mutasi untuk menghapus komentar pada postingan forum. */
export interface DeleteForumCommentVariables {
  postId: string;
  commentId: string;
}

/** Payload untuk membuat komunitas atau forum baru. */
export interface CreateForumPayload {
  name: string;
  description?: string;
  category?: string;
  visibility?: "publik" | "terbatas" | "privat";
  avatarUrl?: string | null;
  bannerUrl?: string | null;
}

/** Payload pembaruan parsial forum (PATCH /forums/:id). */
export type UpdateForumPayload = Partial<CreateForumPayload>;

export interface UpdateForumVariables {
  forumId: string;
  payload: UpdateForumPayload;
}

/** Bentuk data forum mentah dari backend NestJS. */
export interface BackendForumDto {
  id: string;
  creatorId: string;
  name: string;
  slug: string;
  description: string;
  category: string;
  visibility: "publik" | "terbatas" | "privat";
  avatarUrl: string | null;
  bannerUrl: string | null;
  createdAt: string;
  updatedAt: string;
}

/** Data item komunitas atau forum. */
export interface ForumItemDto {
  id: string;
  creator_id?: string;
  name: string;
  slug: string;
  description: string;
  category?: string;
  visibility?: "publik" | "terbatas" | "privat";
  avatar_url?: string | null;
  avatar_color?: string;
  banner_url?: string | null;
  member_count?: number;
  post_count?: number;
  created_at?: string;
  updated_at?: string;
}

/**
 * Identitas viewer mock. Masih dipakai untuk komentar dan data komunitas yang
 * belum punya endpoint backend. Kepemilikan postingan forum memakai user login
 * (`useViewerId`) karena `author_id` diisi dari token oleh backend.
 */
export const MOCK_VIEWER_ID = "10000000-0000-4000-8000-000000000001";
