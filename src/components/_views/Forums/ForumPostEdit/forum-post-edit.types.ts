import type { ForumDetail } from "../ForumDetail/forum-detail.types";

/** Properti untuk tampilan penyuntingan postingan komunitas. */
export interface ForumPostEditViewProps {
  forum: ForumDetail;
  postId: string;
}
