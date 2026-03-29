import { baseApi } from "@/shared/api/base-api";

export interface OrganizationResponse {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  isActive: boolean;
  createdAt?: string;
}

export interface OrganizationMemberResponse {
  userId: string;
  username: string;
  role: string;
}

export interface OrganizationUserLookupResponse {
  userId: string;
  username: string;
  email: string;
}

export interface UpsertOrganizationRequest {
  name: string;
  slug?: string;
  description?: string;
}

export const organizationsApi = {
  getMine: () => baseApi.get<OrganizationResponse[]>("/organizations/mine"),
  getBySlug: (slug: string) => baseApi.get<OrganizationResponse>(`/organizations/${slug}`),
  getMembers: (slug: string) =>
    baseApi.get<OrganizationMemberResponse[]>(`/organizations/${slug}/members`),
  searchUsers: (slug: string, query: string) =>
    baseApi.get<OrganizationUserLookupResponse[]>(`/organizations/${slug}/users/search`, {
      params: { query },
    }),
  create: (payload: UpsertOrganizationRequest) =>
    baseApi.post<OrganizationResponse, UpsertOrganizationRequest>("/organizations", payload),
};
