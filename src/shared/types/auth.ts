export type AppLocale = "tr" | "en";
export type SystemRole = "Admin" | "User" | "Member" | "Viewer";
export type AuthStatus = "checking" | "authenticated" | "unauthenticated";

export interface CurrentUserResponse {
  id: string;
  username: string;
  email: string;
  preferredLanguage: AppLocale;
  systemRole: SystemRole;
  isActive: boolean;
  profileImageUrl?: string | null;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
  preferredLanguage: AppLocale;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginPendingResponse {
  requiresTwoFactor: boolean;
  email?: string;
  expiresAt?: string;
}

export interface TotpSetupResponse {
  secret: string;
  qrCodeUri: string;
  expiresAt: string;
}

export interface VerifyTotpRequest {
  email: string;
  code: string;
}

export interface RefreshRequest {
  refreshToken?: string;
}

export interface RevokeRequest {
  refreshToken?: string;
}

export interface UpdateCurrentUserRequest {
  username: string;
  preferredLanguage: AppLocale;
  profileImageUrl?: string;
}
