import { baseApi } from "@/shared/api/base-api";

export interface ApiKeyCapability {
  code: string;
  label: string;
}

export interface ApiKeyMetadataResponse {
  availableCapabilities: ApiKeyCapability[];
}

export interface ApiKeyResponse {
  id: string;
  label: string;
  organizationId: string;
  capabilities: string[];
  expiresAt?: string | null;
  createdAt?: string;
  isActive?: boolean;
}

export interface ApiKeyCreateRequest {
  label: string;
  organizationId: string;
  expiresAt?: string;
  capabilities: string[];
}

export interface ApiKeyCreatedResponse {
  id: string;
  plainTextKey: string;
  label: string;
}

export const apiKeysApi = {
  getOptions: () => baseApi.get<ApiKeyMetadataResponse>("/api-keys/options"),
  listKeys: () => baseApi.get<ApiKeyResponse[]>("/api-keys"),
  create: (payload: ApiKeyCreateRequest) =>
    baseApi.post<ApiKeyCreatedResponse, ApiKeyCreateRequest>("/api-keys", payload),
  revoke: (apiKeyId: string) => baseApi.delete<boolean>(`/api-keys/${apiKeyId}`),
};
