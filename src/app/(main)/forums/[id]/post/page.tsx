import ForumPostCreateView from "@/components/_views/Forums/ForumPostCreate";
import { getSampleForum } from "@/components/_views/Forums/ForumDetail/forum-detail.types";

interface PageProps {
  params: Promise<{ id: string }>;
}

/** Menghasilkan metadata halaman pembuatan postingan komunitas berdasarkan ID komunitas. */
export async function generateMetadata({ params }: PageProps) {
  const { id } = await params;
  const forum = getSampleForum(id);

  return {
    title: `Buat Postingan di ${forum.name} | Tel-U Knowledge`,
    description: `Tulis dan bagikan postingan baru di ${forum.name}.`,
  };
}

/** Halaman untuk membuat postingan baru di dalam komunitas tertentu. */
export default async function CreateForumPostPage({ params }: PageProps) {
  const { id } = await params;
  const forum = getSampleForum(id);

  return <ForumPostCreateView forum={forum} />;
}
