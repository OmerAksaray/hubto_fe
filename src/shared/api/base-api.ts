import axios, { type AxiosError } from "axios";

import { axiosClient } from "@/shared/api/axios-client";
import { env } from "@/shared/config/env";
import { MockApiError, mockApiRequest } from "@/shared/mocks/mock-api";
import type {
  ApiErrorPayload,
  ApiRequestConfig,
  ApiRequestOptions,
  ApiResponse,
  BaseApiClient,
} from "@/shared/types/api";

interface InternalRequestOptions extends ApiRequestOptions {
  retryAttempted?: boolean;
}

const DEFAULT_ERROR_MESSAGE = "Bir hata olustu. Lutfen tekrar deneyin.";
const SESSION_EXPIRED_MESSAGE = "Oturum suresi doldu. Lutfen tekrar giris yapin.";

let refreshPromise: Promise<boolean> | null = null;
let authFailureHandler: (() => void) | null = null;

const isApiEnvelope = <T>(value: unknown): value is ApiResponse<T> => {
  if (!value || typeof value !== "object") {
    return false;
  }

  const candidate = value as Partial<ApiResponse<T>>;
  return typeof candidate.success === "boolean" && "data" in candidate;
};

const toStringOrNull = (value: unknown): string | null => {
  if (typeof value === "string") {
    return value;
  }
  return null;
};

const toStringArrayOrNull = (value: unknown): string[] | null => {
  if (!Array.isArray(value)) {
    return null;
  }
  const valid = value.every((entry) => typeof entry === "string");
  return valid ? value : null;
};

export class ApiError extends Error {
  public readonly status: number;
  public readonly errors: string[] | null;
  public readonly traceId: string | null;
  public readonly raw: unknown;

  constructor(payload: ApiErrorPayload) {
    super(payload.message);
    this.name = "ApiError";
    this.status = payload.status;
    this.errors = payload.errors;
    this.traceId = payload.traceId;
    this.raw = payload.raw;
  }
}

const normalizeAxiosError = (error: AxiosError): ApiError => {
  const status = error.response?.status ?? 500;
  const responseData = error.response?.data;

  if (isApiEnvelope<unknown>(responseData)) {
    const message = responseData.message ?? DEFAULT_ERROR_MESSAGE;
    return new ApiError({
      status,
      message,
      errors: responseData.errors,
      traceId: responseData.traceId,
      raw: responseData,
    });
  }

  if (responseData && typeof responseData === "object") {
    const message = toStringOrNull((responseData as Record<string, unknown>).message);
    const errors = toStringArrayOrNull((responseData as Record<string, unknown>).errors);
    const traceId = toStringOrNull((responseData as Record<string, unknown>).traceId);

    return new ApiError({
      status,
      message: message ?? DEFAULT_ERROR_MESSAGE,
      errors,
      traceId,
      raw: responseData,
    });
  }

  return new ApiError({
    status,
    message: error.message || DEFAULT_ERROR_MESSAGE,
    errors: null,
    traceId: null,
    raw: responseData,
  });
};

const extractPayload = <T>(value: unknown): T => {
  if (isApiEnvelope<T>(value)) {
    if (!value.success) {
      throw new ApiError({
        status: 400,
        message: value.message ?? DEFAULT_ERROR_MESSAGE,
        errors: value.errors,
        traceId: value.traceId,
        raw: value,
      });
    }

    return value.data;
  }

  return value as T;
};

const refreshSession = async (): Promise<boolean> => {
  if (!refreshPromise) {
    refreshPromise = axiosClient
      .post("/auth/refresh", undefined, { withCredentials: true })
      .then(() => true)
      .catch(() => false)
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
};

const handleAuthFailure = (): void => {
  if (authFailureHandler) {
    authFailureHandler();
  }
};

const request = async <TResponse, TBody = unknown>(
  config: ApiRequestConfig<TBody>,
  options: InternalRequestOptions = {},
): Promise<TResponse> => {
  try {
    if (env.useMockApi) {
      return mockApiRequest<TResponse, TBody>(config);
    }

    const response = await axiosClient.request({
      method: config.method,
      url: config.url,
      data: config.data,
      params: config.params,
      headers: config.headers,
      signal: options.signal,
    });

    return extractPayload<TResponse>(response.data);
  } catch (unknownError) {
    if (unknownError instanceof MockApiError) {
      throw new ApiError({
        status: unknownError.status,
        message: unknownError.message,
        errors: unknownError.errors,
        traceId: unknownError.traceId,
        raw: unknownError,
      });
    }

    if (!axios.isAxiosError(unknownError)) {
      throw new ApiError({
        status: 500,
        message: DEFAULT_ERROR_MESSAGE,
        errors: null,
        traceId: null,
        raw: unknownError,
      });
    }

    const error = unknownError as AxiosError;
    const status = error.response?.status;
    const canRefresh =
      status === 401 &&
      options.requiresAuth !== false &&
      !options.skipAuthRefresh &&
      !options.retryAttempted;

    if (canRefresh) {
      const refreshed = await refreshSession();
      if (refreshed) {
        return request<TResponse, TBody>(config, {
          ...options,
          retryAttempted: true,
        });
      }

      handleAuthFailure();
      throw new ApiError({
        status: 401,
        message: SESSION_EXPIRED_MESSAGE,
        errors: null,
        traceId: null,
        raw: error.response?.data,
      });
    }

    throw normalizeAxiosError(error);
  }
};

export const setAuthFailureHandler = (handler?: () => void): void => {
  authFailureHandler = handler ?? null;
};

export const baseApi: BaseApiClient = {
  request,
  get: <TResponse>(
    url: string,
    options?: ApiRequestOptions & { params?: Record<string, unknown> },
  ) =>
    request<TResponse>({
      method: "get",
      url,
      params: options?.params,
    }, options),
  post: <TResponse, TBody = unknown>(url: string, data?: TBody, options?: ApiRequestOptions) =>
    request<TResponse, TBody>(
      {
        method: "post",
        url,
        data,
      },
      options,
    ),
  put: <TResponse, TBody = unknown>(url: string, data?: TBody, options?: ApiRequestOptions) =>
    request<TResponse, TBody>(
      {
        method: "put",
        url,
        data,
      },
      options,
    ),
  patch: <TResponse, TBody = unknown>(url: string, data?: TBody, options?: ApiRequestOptions) =>
    request<TResponse, TBody>(
      {
        method: "patch",
        url,
        data,
      },
      options,
    ),
  delete: <TResponse>(
    url: string,
    options?: ApiRequestOptions & { data?: unknown },
  ) =>
    request<TResponse, unknown>(
      {
        method: "delete",
        url,
        data: options?.data,
      },
      options,
    ),
};
