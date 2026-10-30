# Shop type from config — 31/10/2026

Main doc: `ibb_shop_backend/docs/31102026/shop_type_from_config.md`.

- `PublicBranch` is `{ name, shopType }`. `App.tsx` shows Coming Soon when `getLayout(shopType)` finds nothing (unset or newer than this build). Build and lint pass.
