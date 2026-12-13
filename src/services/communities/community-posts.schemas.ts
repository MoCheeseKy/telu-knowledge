import { z } from "zod";
import type { CreateForumPostPayload } from "./community-posts.types";

const TITLE_MAX_LENGTH = 300;
const FLAIR_MAX_LENGTH = 60;
const IMAGE_CAPTION_MAX_LENGTH = 200;
const TAGS_MAX_ITEMS = 6;

/** Skema validasi Zod untuk pembuatan postingan baru di forum. */
export const createForumPostSchema = z.object({
  title: z
    .string({ message: "Judul postingan wajib diisi" })
    .trim()
    .min(1, "Judul postingan wajib diisi")
    .max(TITLE_MAX_LENGTH, `Judul postingan maksimal ${TITLE_MAX_LENGTH} karakter`),
  content: z
    .string({ message: "Isi postingan wajib diisi" })
    .trim()
    .min(1, "Isi postingan wajib diisi"),
  flair: z.string().trim().max(FLAIR_MAX_LENGTH).nullable().optional(),
  tags: z
    .array(z.string().trim().min(1))
    .max(TAGS_MAX_ITEMS, `Maksimal ${TAGS_MAX_ITEMS} flair atau tag`)
    .optional(),
  coverImageUrl: z.string().nullable().optional(),
  imageCaption: z
    .string()
    .trim()
    .max(IMAGE_CAPTION_MAX_LENGTH)
    .nullable()
    .optional(),
});

/**
 * Validasi payload pembuatan postingan sebelum dikirim ke backend.
 *
 * @param payload - Data postingan forum yang akan divalidasi.
 * @returns Hasil validasi berisi data bersih atau daftar pesan error.
 */
export function validateCreateForumPost(
  payload: CreateForumPostPayload
):
  | { success: true; data: CreateForumPostPayload }
  | { success: false; errors: string[] } {
  const parsed = createForumPostSchema.safeParse(payload);

  if (!parsed.success) {
    return {
      success: false,
      errors: parsed.error.issues.map((issue) => issue.message),
    };
  }

  return { success: true, data: parsed.data };
}
