export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message: string | null;
  errors: string[] | null;
  traceId: string | null;
}

export interface ApiRequestConfig<TBody = unknown> {
  method: "get" | "post" | "put" | "patch" | "delete";
  url: string;
  data?: TBody;
  params?: Record<string, unknown>;
  headers?: Record<string, string>;
}

export interface ApiRequestOptions {
  requiresAuth?: boolean;
  skipAuthRefresh?: boolean;
  signal?: AbortSignal;
}

export interface BaseApiClient {
  request<TResponse, TBody = unknown>(
    config: ApiRequestConfig<TBody>,
    options?: ApiRequestOptions,
  ): Promise<TResponse>;
  get<TResponse>(
    url: string,
    options?: ApiRequestOptions & { params?: Record<string, unknown> },
  ): Promise<TResponse>;
  post<TResponse, TBody = unknown>(
    url: string,
    data?: TBody,
    options?: ApiRequestOptions,
  ): Promise<TResponse>;
  put<TResponse, TBody = unknown>(
    url: string,
    data?: TBody,
    options?: ApiRequestOptions,
  ): Promise<TResponse>;
  patch<TResponse, TBody = unknown>(
    url: string,
    data?: TBody,
    options?: ApiRequestOptions,
  ): Promise<TResponse>;
  delete<TResponse>(
    url: string,
    options?: ApiRequestOptions & { data?: unknown },
  ): Promise<TResponse>;
}

export interface ApiErrorPayload {
  status: number;
  message: string;
  errors: string[] | null;
  traceId: string | null;
  raw?: unknown;
}
