import type { ForumPostDto } from "@/services/forums/forum-posts.types";
import type { ForumDetail } from "../ForumDetail/forum-detail.types";

/** Properti untuk tampilan pembuatan atau penyuntingan postingan komunitas. */
export interface ForumPostCreateViewProps {
  forum: ForumDetail;
  /** "create" (default) untuk postingan baru; "edit" untuk menyunting postingan milik sendiri. */
  mode?: "create" | "edit";
  /** Data awal postingan — wajib untuk mode "edit". */
  initialPost?: ForumPostDto;
}

/** Properti untuk sidebar panduan penulisan dan aturan komunitas. */
export interface PostGuidelinesSidebarProps {
  forum: ForumDetail;
}
