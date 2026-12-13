import ForumDetailView from "@/components/_views/Forums/ForumDetail";
import { getSampleForum } from "@/components/_views/Forums/ForumDetail/forum-detail.types";

interface PageProps {
  params: Promise<{ id: string }>;
}

/** Menghasilkan metadata halaman detail komunitas berdasarkan ID komunitas. */
export async function generateMetadata({ params }: PageProps) {
  const { id } = await params;
  const forum = getSampleForum(id);

  return {
    title: `${forum.name} | Tel-U Knowledge`,
    description: forum.description,
  };
}

/** Halaman detail komunitas yang menampilkan informasi dan aktivitas komunitas. */
export default async function ForumDetailPage({ params }: PageProps) {
  const { id } = await params;
  const forum = getSampleForum(id);

  return <ForumDetailView forum={forum} />;
}
