"use client";

import { useState, type KeyboardEvent } from "react";
import ForumBanner from "./ForumBanner";
import ForumHighlights from "./ForumHighlights";
import ForumFeed from "./ForumFeed";
import ForumSidebar from "./ForumSidebar";
import { useForumById, useForumPosts } from "@/services/forums/forum-posts.queries";
import { mapForumPostDto } from "./forum-detail.types";
import { useToggleJoinForum, useJoinedForumIds } from "@/services/forums/forum.queries";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";
import type {
  ForumDetailViewProps,
} from "./forum-detail.types";

const tabs = [
  { id: "feed", label: "Feed", panelId: "forum-panel-feed" },
  { id: "about", label: "Tentang", panelId: "forum-panel-about" },
] as const;

type TabId = (typeof tabs)[number]["id"];

/** Tampilan utama halaman detail komunitas dengan banner, tab mobile, feed, dan sidebar. */
export default function ForumDetailView({
  forum: fallbackForum,
}: ForumDetailViewProps) {
  const { data: apiForum } = useForumById(fallbackForum.id);
  const forum = apiForum
    ? {
        ...fallbackForum,
        id: apiForum.id,
        name: apiForum.name,
        description: apiForum.description || fallbackForum.description,
        avatarUrl: apiForum.avatar_url || fallbackForum.avatarUrl,
      }
    : fallbackForum;
  const joinedIds = useJoinedForumIds();
  const toggleJoin = useToggleJoinForum();
  const { toast } = useToast();
  const isJoined = joinedIds.has(forum.id);

  const handleToggleJoin = () => {
    if (toggleJoin.isPending) return;
    toggleJoin.mutate(
      { forumId: forum.id, join: !isJoined },
      { onError: () => toast.error("Gagal memperbarui keanggotaan komunitas.") }
    );
  };
  const [activeTab, setActiveTab] = useState<TabId>("feed");

  // Feed forum langsung dari backend (GET /proxy/forums/:id/posts).
  // Mutasi create/update/delete meng-invalidate query key yang sama, sehingga
  // feed otomatis me-refresh setelah aksi tanpa penanganan khusus.
  const {
    data: postDtos,
    isLoading: isLoadingPosts,
    isError: isErrorPosts,
    refetch: refetchPosts,
  } = useForumPosts(forum.id);

  const posts = (postDtos ?? []).map((dto) =>
    mapForumPostDto(dto, forum.name)
  );

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const currentIndex = tabs.findIndex((tab) => tab.id === activeTab);
    let nextIndex: number | null = null;

    if (event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % tabs.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = tabs.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const nextTab = tabs[nextIndex];
      setActiveTab(nextTab.id);
      document.getElementById(`forum-tab-${nextTab.id}`)?.focus();
    }
  };

  return (
    <div className="grid w-full grid-cols-1 gap-x-10 py-2 sm:py-4 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start xl:grid-cols-[minmax(0,1fr)_340px] xl:gap-x-12">
      <div className="lg:col-start-1 lg:row-start-1">
        <ForumBanner
          forum={forum}
          isJoined={isJoined}
          onToggleJoin={handleToggleJoin}
        />
      </div>

      <div
        role="tablist"
        aria-label="Konten komunitas"
        className="mt-8 flex gap-6 border-b border-[var(--dust)]/50 lg:hidden"
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              id={`forum-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={tab.panelId}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveTab(tab.id)}
              onKeyDown={handleTabKeyDown}
              className={cn(
                "-mb-px border-b-2 px-1 pb-2.5 text-[14px] font-medium transition-colors",
                isActive
                  ? "border-[var(--primary)] text-[var(--primary)]"
                  : "border-transparent text-[var(--muted)] hover:text-[var(--foreground)]"
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div
        id="forum-panel-feed"
        role="tabpanel"
        aria-labelledby="forum-tab-feed"
        className={cn(
          "lg:col-start-1 lg:row-start-2 lg:block",
          activeTab === "feed" ? "block" : "hidden"
        )}
      >
        <ForumHighlights highlights={forum.highlights} />
        {isLoadingPosts ? (
          <div
            className="mt-5 flex flex-col gap-6"
            aria-live="polite"
            aria-busy="true"
          >
            <div className="h-32 w-full rounded-xl bg-[var(--dust)]/30 animate-pulse" />
            <div className="h-32 w-full rounded-xl bg-[var(--dust)]/30 animate-pulse" />
            <div className="h-32 w-full rounded-xl bg-[var(--dust)]/30 animate-pulse" />
          </div>
        ) : isErrorPosts ? (
          <div className="mt-8 flex min-h-[200px] flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-[var(--dust)]/70 text-center">
            <p className="font-sans text-sm font-semibold text-[var(--foreground)]">
              Gagal memuat postingan
            </p>
            <p className="font-sans text-[13px] text-[var(--muted)]">
              Pastikan backend berjalan dan Anda sudah login, lalu coba lagi.
            </p>
            <button
              type="button"
              onClick={() => void refetchPosts()}
              className="mt-2 inline-flex h-9 items-center rounded-lg border border-[var(--dust)] px-4 font-sans text-[13px] font-semibold text-[var(--foreground)] transition-colors hover:bg-[var(--background-accent)] cursor-pointer"
            >
              Coba lagi
            </button>
          </div>
        ) : (
          <ForumFeed posts={posts} forumId={forum.id} />
        )}
      </div>

      <div
        id="forum-panel-about"
        role="tabpanel"
        aria-labelledby="forum-tab-about"
        className={cn(
          "mt-8 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:block",
          activeTab === "about" ? "block" : "hidden"
        )}
      >
        <ForumSidebar forum={forum} />
      </div>
    </div>
  );
}
