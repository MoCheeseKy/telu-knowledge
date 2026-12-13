/**
 * Representasi item komunitas pada halaman Jelajah Forum.
 */
export interface DiscoverForumItem {
  id: string | number;
  name: string;
  description: string;
  author: string;
  members: string;
  discussions: string;
  image: string;
}

/**
 * Properti untuk komponen kartu komunitas pada halaman Jelajah Forum.
 */
export interface ForumCardProps {
  forum: DiscoverForumItem;
  followed: boolean;
  onFollow: () => void;
}
