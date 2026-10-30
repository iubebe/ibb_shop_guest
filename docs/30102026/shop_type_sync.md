# Keeping ShopType in sync — 30/10/2026

Main doc: `ibb_shop_backend/docs/30102026/shop_type_sync.md`.

- `shopType` is a string; `getLayout()` falls back to Coming Soon for a type without a layout. See `src/layouts/registry.ts`.
