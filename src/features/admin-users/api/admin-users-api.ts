import { baseApi } from "@/shared/api/base-api";

export interface UserAdminResponse {
  id: string;
  username: string;
  email: string;
  systemRole: string;
  isActive: boolean;
}

export interface UpdateAdminUserRequest {
  systemRole: string;
  isActive: boolean;
}

export const adminUsersApi = {
  listUsers: () => baseApi.get<UserAdminResponse[]>("/admin/users"),
  updateUser: (userId: string, payload: UpdateAdminUserRequest) =>
    baseApi.put<UserAdminResponse, UpdateAdminUserRequest>(`/admin/users/${userId}`, payload),
};
