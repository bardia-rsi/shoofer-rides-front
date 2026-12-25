# Design & Architecture Decisions

This document summarizes the key engineering decisions, client-side idempotency strategy, and trade-offs for `shoofer-rides-front`.

## 1. Scope & Layout

- **In scope:** Create ride flow (with client-side `Idempotency-Key` management), paginated & filterable rides list, single ride details view, accessible forms, and clear loading / empty / error / retry states.
- **Out of scope:** Maps, geocoding, fare calculation, authentication, payments, driver assignment, status transitions, and WebSockets.
- **Layout:** Mobile-only RTL (`dir="rtl" lang="fa"`) shell constrained to `max-w-[640px]` centered on desktop, following an Uber-inspired monochrome design system (`#000000` primary, `#F6F6F6` surface, `#276EF1` info, `#05944F` success, `#FFC043` warning, `#E11900` error).

## 2. Tech Stack

- **Mandatory:** Next.js 16 (App Router), React 19, TypeScript, `pnpm`.
- **Styling:** Tailwind CSS v4 via `@tailwindcss/postcss` with entry point at `shared/styles/index.css`.
- **Data Fetching:** TanStack Query (`@tanstack/react-query`) via a singleton `queryClient` (`shared/lib/tanStackQuery.ts`) and native `fetch` in `features/rides/services/ridesApi.ts`.
- **Forms & Validation:** `react-hook-form` + `zod` (`@hookform/resolvers/zod`).
- **UI & Animation:** Reusable accessible components under `shared/components/ui/` (`Typography`, `Button`, `Link`, `Input`, `Label`, `Radio`, `Form`, `BottomSheet`, `Toast`, `Pagination`, `EmptyState`, `Skeleton`, `Spinner`, `Icon`, `Image`), using `framer-motion` and `lucide-react`.

## 3. Client-Side `Idempotency-Key` Lifecycle

Implemented in `features/rides/RideRequestSheet.tsx` and sent exclusively via the `Idempotency-Key` HTTP header on `POST /rides`:

1. **New submit:** Generates a UUID via `crypto.randomUUID()` and stores `{ key, fingerprint }` in a ref (`idempotencyRef`), where `fingerprint` is the normalized JSON of `{ pickup, dropoff, serviceType, paymentMethod }`.
2. **Failure / retry:** On API or network error, `idempotencyRef` is preserved. Re-submitting the same payload reuses the **exact same `Idempotency-Key`**.
3. **Payload change:** If the user edits any field so the normalized `fingerprint` differs, a **fresh UUID** is generated for the new operation.
4. **Definitive success or sheet close:** On `201 Created` / `200 OK` replay (or when the bottom sheet closes), `idempotencyRef` is cleared and the form resets so the next ride gets a new key.
5. **Double-submit protection:** The submit button disables and shows a loading spinner while `mutation.isPending` is `true`.

## 4. API Contract & Error Handling

- `NEXT_PUBLIC_API_URL` is strictly required (no hardcoded fallback) and throws a clear error if unset.
- Non-OK responses are parsed into `ApiRequestError` preserving HTTP `status`, backend `code` (`VALIDATION_ERROR`, `IDEMPOTENCY_KEY_REUSED`, `NOT_FOUND`), and `details`.
- `/rides/[id]` explicitly skips automatic retry on `400` and `404` responses and displays a dedicated not-found state.

## 5. UX, Accessibility & Trade-offs

- **Accessibility:** Explicit `<label>` associations via `Label`, `aria-invalid` / `aria-describedby` inline validation errors, `role="dialog"` / `aria-modal="true"` on `BottomSheet`, and `role="status"` / `aria-live="polite"` on toasts.
- **Autofill styling:** Normalized `:-webkit-autofill` in `shared/styles/index.css` so browser autofill does not clash with wrapped inputs.
- **Jalali dates:** Formatted using `Intl.DateTimeFormat("fa-IR-u-ca-persian")` in `YYYY/MM/DD - HH:mm` order with `dir="ltr"` and `tabular-nums`.
- **Trade-off:** Using in-memory `useRef` for the idempotency key keeps the implementation simple and leak-free across sessions, at the cost of not persisting across full page reloads.

## 6. AI Usage Note

AI assistance was used for scaffolding, UI component adaptation, generating Uber-style 3D WebP vehicle/payment illustrations, and drafting documentation. All code, API integration, and git commits were reviewed incrementally with TypeScript verification (`pnpm tsc --noEmit`).
