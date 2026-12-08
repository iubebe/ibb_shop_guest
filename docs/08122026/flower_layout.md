# Flower shop layout — 08/12/2026

Replaces the placeholder from `docs/30102026/layout_registry.md`. Frontend only; no API change.

## Done
- `src/features/flower/`: entry `flower-page.tsx`, pieces in `components/`. `layouts/flower/flower-layout.tsx` renders it.
- Discovery (default): card stack, swipe right or heart adds one to the cart, swipe left or cross skips. Pointer events, no new dependency.
- List: single-column photo feed with an add button per post. Opened by "Xem tất cả", or automatically after the last card.
- Floating checkout button in both modes, opening a bottom sheet with the cart and orders (reuses `CartPanel`, `OrdersPanel`).
- `CartPanel` got an optional `submitLabel` ("Đặt hoa" for flower; default unchanged).

## Decisions
- Instagram "feed" rather than the 3-column profile grid, so price and add button are visible without a detail view.
- Skipped cards are remembered only until reload; "Lướt lại" restarts the deck. No undo.
- No category filter in the flower layout (not requested).
- The QR gate/message states are local to the flower page, similar to `menu-page.tsx`.

## Checked
`pnpm run build`, `pnpm run lint` (only the two existing shadcn warnings). Headless Chrome with touch emulation at 390x844 and 320x568 against a mock API: swipes, buttons, mode switching, order placement.

## Pending / next
- Try on a real phone (iOS Safari swipe feel) against the real backend with `SHOP_TYPE=flower` and real product photos.
- `OrdersPanel` still uses food wording ("Đã phục vụ", "Bàn chưa có đơn hàng nào").
- `NavDrawer` (food) has a hard-coded shop title "Quán Cuốn 3 Miền".
- Release version bump in `ibb_shop_release`.

## Follow-up, same day
- `OrdersPanel` wording is now neutral for both shop types: "Đã ra đơn" / "Chưa ra đơn" / "Đã ra đơn x/y", and "Chưa có đơn hàng nào." (resolves the pending item above).
- `NavDrawer` takes `shopName` from the menu, falling back to "Thực đơn" when the admin left it empty (resolves the hard-coded title).

## Follow-up: list mode is now a grid
- Replaces the single-column feed above: 3-column square photo grid like an Instagram profile (`components/flower-grid.tsx`), with a cart-quantity badge on each photo.
- Tapping a photo opens `components/flower-detail-sheet.tsx` (large photo, price, add button), since tiles have no room for them. `flower-post.tsx` was removed.
- Checked: build, lint, mock API at 390x844 and 320x568.

## Follow-up: checkout button only with items
- The floating button is hidden while the cart is empty (as requested).
- Consequence: the orders tab is reachable only while the cart has items, or right after ordering while the sheet is still open. Pending: another entry point to order status, if wanted.
