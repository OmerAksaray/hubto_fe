/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL?: string;
  readonly VITE_APP_NAME?: string;
  readonly VITE_USE_MOCK_API?: string;
  readonly VITE_MOCK_API_DELAY_MS?: string;
  readonly VITE_AUTH_BYPASS_ENABLED?: string;
  readonly VITE_AUTH_BYPASS_ADMIN_USERNAME?: string;
  readonly VITE_AUTH_BYPASS_ADMIN_PASSWORD?: string;
  readonly VITE_AUTH_BYPASS_ADMIN_EMAIL?: string;
  readonly VITE_AUTH_BYPASS_ADMIN_DISPLAY_NAME?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
