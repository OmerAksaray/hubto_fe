# HubTo.FE

React 19 + TypeScript + shadcn/ui + Tailwind tabanli frontend.

## Environment Kurulumu

1. `.env.example` dosyasini referans alin.
2. Lokal gelistirme icin `.env.development` olusturun.

Ornek:

```env
VITE_APP_NAME=HubTo Developer Platform
VITE_API_URL=http://localhost:5005/api
VITE_USE_MOCK_API=true
VITE_MOCK_API_DELAY_MS=220
VITE_AUTH_BYPASS_ENABLED=true
VITE_AUTH_BYPASS_ADMIN_USERNAME=admin
VITE_AUTH_BYPASS_ADMIN_PASSWORD=admin12345
VITE_AUTH_BYPASS_ADMIN_EMAIL=admin@local.dev
VITE_AUTH_BYPASS_ADMIN_DISPLAY_NAME=Administrator
```

Not:
- `VITE_*` degiskenleri istemciye aciktir. Gercek gizli anahtarlar frontend'e konulmamalidir.
- Backend kapaliyken `VITE_AUTH_BYPASS_ENABLED=true` ile admin bypass login aktif olur.
- Backend kapaliyken sayfa verisi icin `VITE_USE_MOCK_API=true` acik olmalidir.

## Scriptler

- `npm run dev`: development sunucusu
- `npm run check`: lint + typecheck
- `npm run build`: production build
