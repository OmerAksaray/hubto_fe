# HubTo.FE Default Frontend Rules

## 1. Core Stack
- React 19 + TypeScript (strict).
- UI sadece `shadcn/ui` componentleri + Tailwind utility class'lari ile gelistirilir.
- Icon kutuphanesi olarak sadece `lucide-react` kullanilir.
- Routing icin `react-router-dom` (v7).

## 2. State and Data Policy
- Server-state icin tek standart: `@tanstack/react-query`.
- Client-state icin tek standart: `@reduxjs/toolkit`.
- Persist sadece `auth metadata + app preferences` slice'larinda kullanilir (`redux-persist`).
- React Query cache persist edilmez.

## 3. Auth and Security
- Token body, `localStorage`, `sessionStorage` kullanilmaz.
- Auth tamamen `httpOnly secure cookie` uzerinden yurur.
- Tum API istekleri `withCredentials: true` ile gider.
- 401 durumunda single-flight refresh uygulanir; refresh basarisizsa global sign-out + login yonlendirmesi yapilir.

## 4. API Contract
- Backend response formati `ApiResponse<T>` envelope yapisiyla ele alinir.
- Base API client generic olmalidir (`request/get/post/put/patch/delete`).
- Standart request header'lari:
  - `Accept-Language`
  - `X-Device-Id`
  - `X-Device-Fingerprint`

## 5. Forms and Validation
- Tum formlar `react-hook-form` ile yazilir.
- Tum form validasyonlari `zod` + `@hookform/resolvers/zod` ile yapilir.
- Schema-first yaklasim: once Zod schema, sonra `z.infer` ile TS tipleri.

## 6. Date and Table Standards
- Tarih/saat islemleri icin sadece `date-fns` kullanilir.
- `moment` kullanimi yasaktir.
- Tablo altyapisi icin `@tanstack/react-table` kullanilir ve ortak bir `DataTable` primitive uzerinden ilerlenir.

## 7. Quality Gate
- ESLint strict calisir; `no-explicit-any` yasaktir.
- Commit oncesi `lint-staged` zorunludur.
- Husky `pre-commit` hook'u en az `eslint --fix` + `typecheck` calistirir.

## 8. Folder Strategy
- `src/app`: provider/router/store bootstrap.
- `src/shared`: ortak api/types/lib/ui.
- `src/entities`: domain entity modelleri.
- `src/features`: feature-level logic/UI/api.
- `src/pages`: route-level sayfa componentleri.
- `src/widgets`: layout ve birlesik UI bloklari.
