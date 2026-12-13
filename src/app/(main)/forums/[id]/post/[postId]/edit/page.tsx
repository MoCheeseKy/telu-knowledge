import ForumPostEditView from "@/components/_views/Forums/ForumPostEdit";
import { getSampleForum } from "@/components/_views/Forums/ForumDetail/forum-detail.types";

interface PageProps {
  params: Promise<{ id: string; postId: string }>;
}

/** Menghasilkan metadata halaman sunting postingan komunitas berdasarkan ID komunitas. */
export async function generateMetadata({ params }: PageProps) {
  const { id } = await params;
  const forum = getSampleForum(id);

  return {
    title: `Sunting Postingan di ${forum.name} | Tel-U Knowledge`,
    description: `Sunting postingan Anda di ${forum.name}.`,
  };
}

/** Halaman untuk menyunting postingan pada komunitas tertentu. */
export default async function EditForumPostPage({ params }: PageProps) {
  const { id, postId } = await params;
  const forum = getSampleForum(id);

  return <ForumPostEditView forum={forum} postId={postId} />;
}
