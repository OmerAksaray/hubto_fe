import { baseApi } from "@/shared/api/base-api";
import type {
  CurrentUserResponse,
  LoginPendingResponse,
  LoginRequest,
  RegisterRequest,
  RevokeRequest,
  TotpSetupResponse,
  VerifyTotpRequest,
} from "@/shared/types/auth";

export const authService = {
  register: (payload: RegisterRequest) =>
    baseApi.post<TotpSetupResponse, RegisterRequest>("/auth/register", payload, {
      requiresAuth: false,
      skipAuthRefresh: true,
    }),
  login: (payload: LoginRequest) =>
    baseApi.post<LoginPendingResponse, LoginRequest>("/auth/login", payload, {
      requiresAuth: false,
      skipAuthRefresh: true,
    }),
  verifyTotp: (payload: VerifyTotpRequest) =>
    baseApi.post<unknown, VerifyTotpRequest>("/auth/verify-totp", payload, {
      requiresAuth: false,
      skipAuthRefresh: true,
    }),
  resendTotp: (email: string) =>
    baseApi.post<TotpSetupResponse, { email: string }>("/auth/resend-totp", { email }, {
      requiresAuth: false,
      skipAuthRefresh: true,
    }),
  refreshSession: () =>
    baseApi.post<void, undefined>("/auth/refresh", undefined, {
      requiresAuth: false,
      skipAuthRefresh: true,
    }),
  revokeSession: (payload?: RevokeRequest) =>
    baseApi.post<void, RevokeRequest | undefined>("/auth/revoke", payload, {
      requiresAuth: true,
      skipAuthRefresh: true,
    }),
  bootstrapSession: () =>
    baseApi.get<CurrentUserResponse>("/me", {
      requiresAuth: true,
    }),
};
