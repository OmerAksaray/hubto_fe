const toBoolean = (value: string | undefined, fallback = false): boolean => {
  if (typeof value !== "string") {
    return fallback;
  }
  return value.toLowerCase() === "true";
};

const toStringWithFallback = (value: string | undefined, fallback: string): string => {
  if (typeof value === "string" && value.length > 0) {
    return value;
  }
  return fallback;
};

const toNumber = (value: string | undefined, fallback: number): number => {
  if (typeof value !== "string") {
    return fallback;
  }

  const next = Number(value);
  return Number.isFinite(next) ? next : fallback;
};

export const env = {
  appName: toStringWithFallback(import.meta.env.VITE_APP_NAME, "HubTo Platform"),
  apiBaseUrl: toStringWithFallback(import.meta.env.VITE_API_URL, "http://localhost:5005/api"),
  useMockApi: toBoolean(import.meta.env.VITE_USE_MOCK_API, false),
  mockApiDelayMs: toNumber(import.meta.env.VITE_MOCK_API_DELAY_MS, 240),
  authBypassEnabled: toBoolean(import.meta.env.VITE_AUTH_BYPASS_ENABLED, false),
  authBypassAdminUsername: toStringWithFallback(
    import.meta.env.VITE_AUTH_BYPASS_ADMIN_USERNAME,
    "admin",
  ),
  authBypassAdminPassword: toStringWithFallback(
    import.meta.env.VITE_AUTH_BYPASS_ADMIN_PASSWORD,
    "admin12345",
  ),
  authBypassAdminEmail: toStringWithFallback(
    import.meta.env.VITE_AUTH_BYPASS_ADMIN_EMAIL,
    "admin@local.dev",
  ),
  authBypassAdminDisplayName: toStringWithFallback(
    import.meta.env.VITE_AUTH_BYPASS_ADMIN_DISPLAY_NAME,
    "Admin",
  ),
} as const;
