import { env } from "@/shared/config/env";
import type { ApiRequestConfig } from "@/shared/types/api";
import type { AppLocale, CurrentUserResponse, SystemRole } from "@/shared/types/auth";

interface Organization {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  isActive: boolean;
  createdAt: string;
}

interface OrganizationMember {
  userId: string;
  username: string;
  role: string;
}

interface OrganizationUserLookup {
  userId: string;
  username: string;
  email: string;
}

interface AdminUser {
  id: string;
  username: string;
  email: string;
  systemRole: SystemRole;
  isActive: boolean;
}

interface ApiKeyCapability {
  code: string;
  label: string;
}

interface ApiKeyItem {
  id: string;
  label: string;
  organizationId: string;
  capabilities: string[];
  expiresAt?: string | null;
  createdAt: string;
  isActive: boolean;
}

interface ApiKeyCreatePayload {
  label?: string;
  organizationId?: string;
  capabilities?: string[];
  expiresAt?: string;
}

interface ProfileUpdatePayload {
  username?: string;
  preferredLanguage?: AppLocale;
  profileImageUrl?: string;
}

interface AdminUpdatePayload {
  systemRole?: SystemRole;
  isActive?: boolean;
}

interface LoginPayload {
  email?: string;
  password?: string;
}

interface RegisterPayload {
  email?: string;
}

interface OrganizationCreatePayload {
  name?: string;
  slug?: string;
  description?: string;
}

interface MockState {
  currentUser: CurrentUserResponse;
  organizations: Organization[];
  organizationMembers: Record<string, OrganizationMember[]>;
  organizationUsers: Record<string, OrganizationUserLookup[]>;
  adminUsers: AdminUser[];
  apiCapabilities: ApiKeyCapability[];
  apiKeys: ApiKeyItem[];
}

export class MockApiError extends Error {
  public readonly status: number;
  public readonly errors: string[] | null;
  public readonly traceId: string | null;

  constructor(status: number, message: string, errors: string[] | null = null) {
    super(message);
    this.name = "MockApiError";
    this.status = status;
    this.errors = errors;
    this.traceId = "mock-trace";
  }
}

const wait = (ms: number): Promise<void> =>
  new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });

const createId = (prefix: string): string =>
  `${prefix}-${Math.random().toString(36).slice(2, 8)}-${Date.now().toString(36)}`;

const toSlug = (name: string): string =>
  name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-");

const cloneValue = <T>(value: T): T => {
  if (typeof structuredClone === "function") {
    return structuredClone(value);
  }
  return JSON.parse(JSON.stringify(value)) as T;
};

const state: MockState = {
  currentUser: {
    id: "user-admin-001",
    username: env.authBypassAdminDisplayName,
    email: env.authBypassAdminEmail,
    preferredLanguage: "tr",
    systemRole: "Admin",
    isActive: true,
    profileImageUrl: null,
  },
  organizations: [
    {
      id: "org-1001",
      name: "Core Platform",
      slug: "core-platform",
      description: "Ana artifact, pipeline ve release yonetimi organizasyonu.",
      isActive: true,
      createdAt: "2026-01-10T08:30:00Z",
    },
    {
      id: "org-1002",
      name: "Data Mesh",
      slug: "data-mesh",
      description: "ML modelleri, veri urunleri ve stream servisleri.",
      isActive: true,
      createdAt: "2026-02-02T10:45:00Z",
    },
    {
      id: "org-1003",
      name: "Sandbox Lab",
      slug: "sandbox-lab",
      description: "POC ve test ortamlari icin izole calisma alani.",
      isActive: false,
      createdAt: "2026-02-20T12:00:00Z",
    },
  ],
  organizationMembers: {
    "core-platform": [
      { userId: "u-101", username: "burak", role: "Owner" },
      { userId: "u-102", username: "selin", role: "Maintainer" },
      { userId: "u-103", username: "can", role: "Member" },
    ],
    "data-mesh": [
      { userId: "u-104", username: "dila", role: "Owner" },
      { userId: "u-105", username: "mert", role: "Member" },
    ],
    "sandbox-lab": [{ userId: "u-106", username: "arda", role: "Maintainer" }],
  },
  organizationUsers: {
    "core-platform": [
      { userId: "u-101", username: "burak", email: "burak@hubto.dev" },
      { userId: "u-102", username: "selin", email: "selin@hubto.dev" },
      { userId: "u-103", username: "can", email: "can@hubto.dev" },
      { userId: "u-104", username: "dila", email: "dila@hubto.dev" },
    ],
    "data-mesh": [
      { userId: "u-104", username: "dila", email: "dila@hubto.dev" },
      { userId: "u-105", username: "mert", email: "mert@hubto.dev" },
      { userId: "u-107", username: "pinar", email: "pinar@hubto.dev" },
    ],
    "sandbox-lab": [
      { userId: "u-106", username: "arda", email: "arda@hubto.dev" },
      { userId: "u-108", username: "ece", email: "ece@hubto.dev" },
    ],
  },
  adminUsers: [
    {
      id: "user-admin-001",
      username: env.authBypassAdminDisplayName,
      email: env.authBypassAdminEmail,
      systemRole: "Admin",
      isActive: true,
    },
    { id: "user-201", username: "selin", email: "selin@hubto.dev", systemRole: "User", isActive: true },
    { id: "user-202", username: "mert", email: "mert@hubto.dev", systemRole: "Member", isActive: true },
    { id: "user-203", username: "pinar", email: "pinar@hubto.dev", systemRole: "Viewer", isActive: false },
  ],
  apiCapabilities: [
    { code: "artifact:read", label: "Artifact Read" },
    { code: "artifact:write", label: "Artifact Write" },
    { code: "organization:admin", label: "Organization Admin" },
    { code: "plugin:execute", label: "Plugin Execute" },
  ],
  apiKeys: [
    {
      id: "key-1",
      label: "CI Pipeline Key",
      organizationId: "org-1001",
      capabilities: ["artifact:read", "artifact:write"],
      expiresAt: "2026-12-31T23:59:59Z",
      createdAt: "2026-03-01T09:00:00Z",
      isActive: true,
    },
    {
      id: "key-2",
      label: "Observability Agent",
      organizationId: "org-1002",
      capabilities: ["artifact:read", "plugin:execute"],
      expiresAt: null,
      createdAt: "2026-03-10T07:30:00Z",
      isActive: true,
    },
  ],
};

const resolvePath = (url: string): string => {
  const [path] = url.split("?");
  return path;
};

const parseSlug = (pattern: RegExp, path: string): string | null => {
  const match = pattern.exec(path);
  return match?.[1] ?? null;
};

const parseId = (pattern: RegExp, path: string): string | null => {
  const match = pattern.exec(path);
  return match?.[1] ?? null;
};

const assertObjectPayload = <T>(value: unknown): T => {
  if (value && typeof value === "object") {
    return value as T;
  }
  return {} as T;
};

export const mockApiRequest = async <TResponse, TBody = unknown>(
  config: ApiRequestConfig<TBody>,
): Promise<TResponse> => {
  const method = config.method;
  const path = resolvePath(config.url);
  const payload = config.data as unknown;

  await wait(env.mockApiDelayMs);

  if (method === "get" && path === "/me") {
    return cloneValue(state.currentUser) as TResponse;
  }

  if (method === "put" && path === "/me") {
    const data = assertObjectPayload<ProfileUpdatePayload>(payload);
    state.currentUser = {
      ...state.currentUser,
      username: data.username ?? state.currentUser.username,
      preferredLanguage: data.preferredLanguage ?? state.currentUser.preferredLanguage,
      profileImageUrl: data.profileImageUrl ?? state.currentUser.profileImageUrl ?? null,
    };

    return cloneValue(state.currentUser) as TResponse;
  }

  if (method === "post" && path === "/me/profile-image") {
    state.currentUser = {
      ...state.currentUser,
      profileImageUrl: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?w=300&q=80",
    };
    return cloneValue(state.currentUser) as TResponse;
  }

  if (method === "post" && path === "/auth/login") {
    const data = assertObjectPayload<LoginPayload>(payload);
    if (!data.email || !data.password) {
      throw new MockApiError(400, "Email ve sifre zorunludur.");
    }

    return {
      requiresTwoFactor: false,
      email: data.email,
      expiresAt: new Date(Date.now() + 10 * 60 * 1000).toISOString(),
    } as TResponse;
  }

  if (method === "post" && path === "/auth/register") {
    const data = assertObjectPayload<RegisterPayload>(payload);
    return {
      secret: "MOCK-TOTP-SECRET",
      qrCodeUri: `otpauth://totp/HubTo:${data.email ?? "user"}?secret=MOCK-TOTP-SECRET&issuer=HubTo`,
      expiresAt: new Date(Date.now() + 5 * 60 * 1000).toISOString(),
    } as TResponse;
  }

  if (method === "post" && (path === "/auth/refresh" || path === "/auth/revoke" || path === "/auth/verify-totp" || path === "/auth/resend-totp")) {
    return undefined as TResponse;
  }

  if (method === "get" && path === "/organizations/mine") {
    return cloneValue(state.organizations) as TResponse;
  }

  if (method === "post" && path === "/organizations") {
    const data = assertObjectPayload<OrganizationCreatePayload>(payload);
    if (!data.name) {
      throw new MockApiError(400, "Organization adi zorunludur.");
    }

    const slug = data.slug || toSlug(data.name);
    const newOrganization: Organization = {
      id: createId("org"),
      name: data.name,
      slug,
      description: data.description ?? null,
      isActive: true,
      createdAt: new Date().toISOString(),
    };

    state.organizations = [newOrganization, ...state.organizations];
    state.organizationMembers[slug] = [{ userId: state.currentUser.id, username: state.currentUser.username, role: "Owner" }];
    state.organizationUsers[slug] = [
      { userId: state.currentUser.id, username: state.currentUser.username, email: state.currentUser.email },
    ];

    return cloneValue(newOrganization) as TResponse;
  }

  const organizationSlug = parseSlug(/^\/organizations\/([^/]+)$/, path);
  if (method === "get" && organizationSlug) {
    const organization = state.organizations.find((item) => item.slug === organizationSlug);
    if (!organization) {
      throw new MockApiError(404, "Organization bulunamadi.");
    }
    return cloneValue(organization) as TResponse;
  }

  const memberSlug = parseSlug(/^\/organizations\/([^/]+)\/members$/, path);
  if (method === "get" && memberSlug) {
    return cloneValue(state.organizationMembers[memberSlug] ?? []) as TResponse;
  }

  const searchSlug = parseSlug(/^\/organizations\/([^/]+)\/users\/search$/, path);
  if (method === "get" && searchSlug) {
    const queryRaw = config.params?.query;
    const query = typeof queryRaw === "string" ? queryRaw.toLowerCase() : "";
    const allUsers = state.organizationUsers[searchSlug] ?? [];
    if (!query) {
      return cloneValue(allUsers) as TResponse;
    }
    const filtered = allUsers.filter(
      (item) =>
        item.username.toLowerCase().includes(query) || item.email.toLowerCase().includes(query),
    );
    return cloneValue(filtered) as TResponse;
  }

  if (method === "get" && path === "/admin/users") {
    return cloneValue(state.adminUsers) as TResponse;
  }

  const adminUserId = parseId(/^\/admin\/users\/([^/]+)$/, path);
  if (method === "put" && adminUserId) {
    const payloadData = assertObjectPayload<AdminUpdatePayload>(payload);
    const index = state.adminUsers.findIndex((user) => user.id === adminUserId);
    if (index < 0) {
      throw new MockApiError(404, "Kullanici bulunamadi.");
    }
    const current = state.adminUsers[index];
    const next: AdminUser = {
      ...current,
      systemRole: payloadData.systemRole ?? current.systemRole,
      isActive: payloadData.isActive ?? current.isActive,
    };
    state.adminUsers[index] = next;
    return cloneValue(next) as TResponse;
  }

  if (method === "get" && path === "/api-keys/options") {
    return { availableCapabilities: cloneValue(state.apiCapabilities) } as TResponse;
  }

  if (method === "get" && path === "/api-keys") {
    return cloneValue(state.apiKeys) as TResponse;
  }

  if (method === "post" && path === "/api-keys") {
    const data = assertObjectPayload<ApiKeyCreatePayload>(payload);
    if (!data.label || !data.organizationId || !Array.isArray(data.capabilities)) {
      throw new MockApiError(400, "API key olusturma verisi eksik.");
    }

    const newKey: ApiKeyItem = {
      id: createId("key"),
      label: data.label,
      organizationId: data.organizationId,
      capabilities: data.capabilities,
      expiresAt: data.expiresAt ?? null,
      createdAt: new Date().toISOString(),
      isActive: true,
    };
    state.apiKeys = [newKey, ...state.apiKeys];

    return {
      id: newKey.id,
      plainTextKey: `mock_${Math.random().toString(36).slice(2)}_${Date.now().toString(36)}`,
      label: newKey.label,
    } as TResponse;
  }

  const apiKeyId = parseId(/^\/api-keys\/([^/]+)$/, path);
  if (method === "delete" && apiKeyId) {
    const beforeCount = state.apiKeys.length;
    state.apiKeys = state.apiKeys.filter((item) => item.id !== apiKeyId);
    return (beforeCount !== state.apiKeys.length) as TResponse;
  }

  throw new MockApiError(404, `Mock endpoint tanimli degil: [${method.toUpperCase()}] ${path}`);
};
