import { lazy } from 'react'
import type { KnownShopType } from '@/api/types'
import type { ShopLayout } from './types'

/**
 * One entry per `KnownShopType` (the compiler enforces it). To add a shop type:
 * 1. add it to `ShopType` in the backend and to `KnownShopType` in `src/api/types.ts`,
 * 2. create `src/layouts/<type>/<type>-layout.tsx` with a named export,
 * 3. register it here (lazy, so shops only download their own layout),
 * 4. only then add it to `ENABLED_SHOP_TYPES` in ibb_shop_release so admins can pick it.
 */
const LAYOUTS: Record<KnownShopType, ShopLayout> = {
  food: lazy(() => import('./food/food-layout').then((m) => ({ default: m.FoodLayout }))),
  flower: lazy(() => import('./flower/flower-layout').then((m) => ({ default: m.FlowerLayout }))),
}

/** The layout for a type from the backend, or undefined when this build is older than the backend. */
export function getLayout(shopType: string): ShopLayout | undefined {
  return Object.hasOwn(LAYOUTS, shopType) ? LAYOUTS[shopType as KnownShopType] : undefined
}
