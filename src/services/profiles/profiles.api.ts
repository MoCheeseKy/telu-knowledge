import { apiFetch } from "@/lib/api/client";
import type { ApiEnvelope } from "@/lib/api/api.types";
import type {
  CreateProfilePayload,
  FollowUserDto,
  MyProfileData,
  ProfilesListData,
  UpdateProfilePayload,
} from "./profiles.types";

/**
 * Membuat profil baru untuk user yang sedang login (POST /proxy/profiles).
 */
export async function createProfile(
  payload: CreateProfilePayload
): Promise<ApiEnvelope<MyProfileData>> {
  return apiFetch<MyProfileData>("/proxy/profiles", {
    method: "POST",
    body: {
      displayName: payload.displayName,
      ...(payload.avatarUrl !== undefined ? { avatarUrl: payload.avatarUrl } : {}),
    },
    source: "backend",
  });
}

/**
 * Mengambil seluruh daftar profil pengguna (GET /proxy/profiles).
 */
export async function getAllProfiles(): Promise<ApiEnvelope<ProfilesListData>> {
  return apiFetch<ProfilesListData>("/proxy/profiles", {
    method: "GET",
    source: "backend",
  });
}

/**
 * Mengambil detail profil berdasarkan ID (GET /proxy/profiles/:id).
 */
export async function getProfileById(
  id: string
): Promise<ApiEnvelope<MyProfileData>> {
  return apiFetch<MyProfileData>(`/proxy/profiles/${encodeURIComponent(id)}`, {
    method: "GET",
    source: "backend",
  });
}

/**
 * Mengambil detail profil milik sendiri (GET /proxy/profiles/me).
 * Default source 'mock' karena backend NestJS belum menyediakan endpoint profil.
 */
export async function getMyProfile(): Promise<ApiEnvelope<MyProfileData>> {
  return apiFetch<MyProfileData>("/proxy/profiles/me", {
    method: "GET",
    source: "backend",
  });
}

/**
 * Memperbarui profil milik sendiri (PATCH /proxy/profiles/me).
 * Patch parsial: hanya field yang dikirim yang diubah; `null` mengosongkan
 * field nullable.
 */
export async function updateMyProfile(
  payload: UpdateProfilePayload
): Promise<ApiEnvelope<MyProfileData>> {
  // Backend UpdateProfileDto hanya menerima displayName dan avatarUrl (forbidNonWhitelisted: true).
  const backendPayload: { displayName?: string; avatarUrl?: string | null } = {};
  if (payload.displayName !== undefined) {
    backendPayload.displayName = payload.displayName;
  }
  if (payload.avatarUrl !== undefined) {
    backendPayload.avatarUrl = payload.avatarUrl;
  }

  return apiFetch<MyProfileData>("/proxy/profiles/me", {
    method: "PATCH",
    body: backendPayload,
    source: "backend",
  });
}

/**
 * Menghapus akun milik sendiri (DELETE /proxy/profiles/me).
 * Soft delete: baris profil ditandai `deleted_at` — SELURUH konten (artikel,
 * komentar, post forum, komentar forum) beserta nama penulis TETAP tersimpan
 * untuk ditelusuri. Lihat docs/integrasi-profil/03-delete-account.md.
 */
export async function deleteMyAccount(): Promise<ApiEnvelope<null>> {
  return apiFetch<null>("/proxy/profiles/me", {
    method: "DELETE",
    source: "backend",
  });
}

/**
 * Mengambil daftar pengikut profil milik sendiri (GET /proxy/profiles/me/followers).
 */
export async function getMyFollowers(): Promise<ApiEnvelope<FollowUserDto[]>> {
  return apiFetch<FollowUserDto[]>("/proxy/profiles/me/followers", {
    method: "GET",
    source: "mock",
  });
}

/**
 * Mengambil daftar akun yang diikuti oleh profil milik sendiri (GET /proxy/profiles/me/following).
 */
export async function getMyFollowing(): Promise<ApiEnvelope<FollowUserDto[]>> {
  return apiFetch<FollowUserDto[]>("/proxy/profiles/me/following", {
    method: "GET",
    source: "mock",
  });
}

/**
 * Kumpulan fungsi klien API untuk fitur profil pengguna.
 */
export const profilesApi = {
  createProfile,
  getAllProfiles,
  getProfileById,
  getMyProfile,
  updateMyProfile,
  deleteMyAccount,
  getMyFollowers,
  getMyFollowing,
};