import axios, { type InternalAxiosRequestConfig } from "axios";
import { env } from "@/shared/config/env";

const DEVICE_ID_COOKIE = "hubto_device_id";
const apiBaseUrl = env.apiBaseUrl;

const getCookieValue = (cookieName: string): string | null => {
  if (typeof document === "undefined") {
    return null;
  }

  const cookiePrefix = `${cookieName}=`;
  const cookies = document.cookie.split(";");
  for (const part of cookies) {
    const entry = part.trim();
    if (entry.startsWith(cookiePrefix)) {
      return decodeURIComponent(entry.slice(cookiePrefix.length));
    }
  }

  return null;
};

const setCookieValue = (cookieName: string, value: string, maxAge: number): void => {
  if (typeof document === "undefined") {
    return;
  }

  document.cookie = `${cookieName}=${encodeURIComponent(value)}; path=/; max-age=${maxAge}; SameSite=Lax`;
};

const getOrCreateDeviceId = (): string => {
  const existing = getCookieValue(DEVICE_ID_COOKIE);
  if (existing) {
    return existing;
  }

  const generated =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `device-${Date.now()}`;

  setCookieValue(DEVICE_ID_COOKIE, generated, 60 * 60 * 24 * 365);
  return generated;
};

const resolveLocale = (): string => {
  if (typeof document !== "undefined" && document.documentElement.lang) {
    return document.documentElement.lang;
  }

  if (typeof navigator !== "undefined" && navigator.language) {
    return navigator.language;
  }

  return "tr";
};

const resolveDeviceFingerprint = (): string => {
  if (typeof navigator === "undefined") {
    return "unknown";
  }

  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone ?? "UTC";
  return [navigator.language, timezone, navigator.platform, navigator.userAgent].join("|");
};

const setRequestHeaders = (config: InternalAxiosRequestConfig): InternalAxiosRequestConfig => {
  const deviceId = getOrCreateDeviceId();
  const fingerprint = resolveDeviceFingerprint();
  const locale = resolveLocale();

  config.headers.set("Accept-Language", locale);
  config.headers.set("X-Device-Id", deviceId);
  config.headers.set("X-Device-Fingerprint", fingerprint);

  return config;
};

export const axiosClient = axios.create({
  baseURL: apiBaseUrl,
  withCredentials: true,
});

axiosClient.interceptors.request.use(setRequestHeaders);

export { apiBaseUrl };
