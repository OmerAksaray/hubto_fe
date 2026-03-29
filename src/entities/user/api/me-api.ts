import { baseApi } from "@/shared/api/base-api";
import type { CurrentUserResponse, UpdateCurrentUserRequest } from "@/shared/types/auth";

export const meApi = {
  getCurrentUser: () => baseApi.get<CurrentUserResponse>("/me"),
  updateCurrentUser: (payload: UpdateCurrentUserRequest) =>
    baseApi.put<CurrentUserResponse, UpdateCurrentUserRequest>("/me", payload),
  uploadProfileImage: (file: File) => {
    const formData = new FormData();
    formData.append("file", file);
    return baseApi.post<CurrentUserResponse, FormData>("/me/profile-image", formData);
  },
};
