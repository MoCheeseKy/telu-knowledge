import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { communityPostsApi } from "./community-posts.api";
import type {
  ForumPostDto,
  CreateForumPostVariables,
  UpdateForumPostVariables,
  ForumCommentDto,
  CreateForumCommentVariables,
  UpdateForumCommentVariables,
  DeleteForumCommentVariables,
  RepostStatusDto,
  UserRepostItemDto,
  CreateCommunityPayload,
  CommunityItemDto,
} from "./community-posts.types";

export const forumPostKeys = {
  all: ["forum-posts"] as const,
  lists: () => [...forumPostKeys.all, "list"] as const,
  list: (forumId: string) => [...forumPostKeys.lists(), forumId] as const,
  details: () => [...forumPostKeys.all, "detail"] as const,
  detail: (id: string) => [...forumPostKeys.details(), id] as const,
  comments: (postId: string) =>
    [...forumPostKeys.detail(postId), "comments"] as const,
  repostStatus: (postId: string) =>
    [...forumPostKeys.all, "repost-status", postId] as const,
  userReposts: (userId: string) =>
    [...forumPostKeys.all, "user-reposts", userId] as const,
};

export function useForumPostDetail(postId?: string | null) {
  return useQuery<ForumPostDto>({
    queryKey: forumPostKeys.detail(postId ?? ""),
    queryFn: async (): Promise<ForumPostDto> => {
      if (!postId) {
        throw new Error("ID postingan wajib diisi");
      }
      const res = await communityPostsApi.getForumPostDetail(postId);
      return res.data;
    },
    enabled: Boolean(postId),
  });
}

export function useForumPosts(forumId?: string | null) {
  return useQuery<ForumPostDto[]>({
    queryKey: forumPostKeys.list(forumId ?? ""),
    queryFn: async (): Promise<ForumPostDto[]> => {
      if (!forumId) {
        throw new Error("ID forum wajib diisi");
      }
      const res = await communityPostsApi.listForumPosts(forumId);
      return res.data;
    },
    enabled: Boolean(forumId),
  });
}

export function useCreateForumPost() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ forumId, payload }: CreateForumPostVariables) =>
      communityPostsApi.createForumPost(forumId, payload),
    retry: false,
    onSuccess: (_res, { forumId }) => {
      void queryClient.invalidateQueries({
        queryKey: forumPostKeys.list(forumId),
      });
      void queryClient.invalidateQueries({
        queryKey: forumPostKeys.all,
      });
    },
  });
}

export function useUpdateForumPost() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ postId, payload }: UpdateForumPostVariables) =>
      communityPostsApi.updateForumPost(postId, payload),
    retry: false,
    onSuccess: (res) => {
      if (res?.data?.id) {
        queryClient.setQueryData(forumPostKeys.detail(res.data.id), res.data);
      }
      void queryClient.invalidateQueries({
        queryKey: forumPostKeys.all,
      });
    },
  });
}

export function useDeleteForumPost() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (postId: string) => communityPostsApi.deleteForumPost(postId),
    retry: false,
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: forumPostKeys.all,
      });
    },
  });
}

export function useAllForumPosts() {
  return useQuery<ForumPostDto[]>({
    queryKey: forumPostKeys.lists(),
    queryFn: async (): Promise<ForumPostDto[]> => {
      const res = await communityPostsApi.listAllForumPosts();
      return res.data;
    },
  });
}

export function useCreateCommunity() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateCommunityPayload) =>
      communityPostsApi.createCommunity(payload),
    retry: false,
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: ["communities"],
      });
      void queryClient.invalidateQueries({
        queryKey: ["recommendations", "communities"],
      });
    },
  });
}

export function useCommunities() {
  return useQuery<CommunityItemDto[]>({
    queryKey: ["communities"],
    queryFn: async () => {
      const res = await communityPostsApi.listCommunities();
      return res.data;
    },
  });
}

export function useForumPostComments(postId?: string | null) {
  return useQuery<ForumCommentDto[]>({
    queryKey: forumPostKeys.comments(postId ?? ""),
    queryFn: async (): Promise<ForumCommentDto[]> => {
      if (!postId) {
        throw new Error("ID postingan wajib diisi");
      }
      const res = await communityPostsApi.getForumPostComments(postId);
      return res.data;
    },
    enabled: Boolean(postId),
  });
}

export function useCreateForumComment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ postId, payload }: CreateForumCommentVariables) =>
      communityPostsApi.createForumComment(postId, payload),
    retry: false,
    onSuccess: (_res, { postId }) => {
      void queryClient.invalidateQueries({
        queryKey: forumPostKeys.comments(postId),
      });
      void queryClient.invalidateQueries({
        queryKey: forumPostKeys.detail(postId),
      });
    },
  });
}

export function useUpdateForumComment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ postId, commentId, payload }: UpdateForumCommentVariables) =>
      communityPostsApi.updateForumComment(postId, commentId, payload),
    retry: false,
    onSuccess: (_res, { postId }) => {
      void queryClient.invalidateQueries({
        queryKey: forumPostKeys.comments(postId),
      });
    },
  });
}

export function useDeleteForumComment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ postId, commentId }: DeleteForumCommentVariables) =>
      communityPostsApi.deleteForumComment(postId, commentId),
    retry: false,
    onSuccess: (_res, { postId }) => {
      void queryClient.invalidateQueries({
        queryKey: forumPostKeys.comments(postId),
      });
      void queryClient.invalidateQueries({
        queryKey: forumPostKeys.detail(postId),
      });
    },
  });
}

export function useForumPostRepostStatus(postId?: string | null) {
  return useQuery<RepostStatusDto>({
    queryKey: forumPostKeys.repostStatus(postId ?? ""),
    queryFn: async (): Promise<RepostStatusDto> => {
      if (!postId) {
        throw new Error("ID postingan wajib diisi");
      }
      const res = await communityPostsApi.getForumPostRepostStatus(postId);
      return res.data;
    },
    enabled: Boolean(postId),
  });
}

export function useToggleForumPostRepost(postId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => communityPostsApi.toggleForumPostRepost(postId),
    retry: false,
    onMutate: async () => {
      await queryClient.cancelQueries({
        queryKey: forumPostKeys.repostStatus(postId),
      });

      const previous = queryClient.getQueryData<RepostStatusDto>(
        forumPostKeys.repostStatus(postId)
      );

      if (previous) {
        queryClient.setQueryData<RepostStatusDto>(
          forumPostKeys.repostStatus(postId),
          {
            isReposted: !previous.isReposted,
            repostsCount: previous.repostsCount + (previous.isReposted ? -1 : 1),
          }
        );
      }

      return { previous };
    },
    onError: (_err, _vars, ctx) => {
      if (ctx?.previous) {
        queryClient.setQueryData(
          forumPostKeys.repostStatus(postId),
          ctx.previous
        );
      }
    },
    onSuccess: (res) => {
      if (res?.data) {
        queryClient.setQueryData(forumPostKeys.repostStatus(postId), res.data);
      }
      void queryClient.invalidateQueries({
        queryKey: forumPostKeys.detail(postId),
      });
      void queryClient.invalidateQueries({
        queryKey: forumPostKeys.lists(),
      });
      void queryClient.invalidateQueries({
        queryKey: [...forumPostKeys.all, "user-reposts"],
      });
    },
  });
}

export function useUserReposts(userId?: string | null) {
  return useQuery<UserRepostItemDto[]>({
    queryKey: forumPostKeys.userReposts(userId ?? ""),
    queryFn: async (): Promise<UserRepostItemDto[]> => {
      if (!userId) {
        throw new Error("ID pengguna wajib diisi");
      }
      const res = await communityPostsApi.listUserReposts(userId);
      return res.data;
    },
    enabled: Boolean(userId),
  });
}

export function useToggleForumPostLike() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (postId: string) => communityPostsApi.toggleForumPostLike(postId),
    retry: false,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: forumPostKeys.all });
    },
  });
}
