# Layout registry and "Coming Soon" — 30/10/2026

Main doc: `ibb_shop_backend/docs/30102026/shop_type_setup.md`.

- `App.tsx` reads `GET /branch/public`. Not set up -> `components/coming-soon.tsx`. Otherwise renders the layout for `shopType` from `src/layouts/registry.ts` (lazy-loaded, one chunk per layout).
- `src/layouts/<type>/<type>-layout.tsx` is the entry of a layout; `Record<ShopType, ShopLayout>` makes the compiler fail if a type has no layout. Steps to add a type are in the comment in `registry.ts`.
- `food` wraps the existing menu page. `flower` is a placeholder that reuses the same page until its design exists.
- `usePublicBranchName` became `usePublicBranch` (returns name, type, setup state).
- Existing `features/`, `components/`, `api/` stay shared; layouts compose them. Moving menu code under `layouts/food/` was deliberately not done to keep the diff small.
- Build passes; lint shows only existing warnings. Not checked in a browser at 390px yet.
