import { lazy } from 'react'
import type { ShopType } from '@/api/types'
import type { ShopLayout } from './types'

/**
 * One entry per `ShopType` (the compiler enforces it). To add a shop type:
 * 1. add it to `ShopType` in the backend and in `src/api/types.ts`,
 * 2. create `src/layouts/<type>/<type>-layout.tsx` with a named export,
 * 3. register it here (lazy, so shops only download their own layout).
 */
export const LAYOUTS: Record<ShopType, ShopLayout> = {
  food: lazy(() => import('./food/food-layout').then((m) => ({ default: m.FoodLayout }))),
  flower: lazy(() => import('./flower/flower-layout').then((m) => ({ default: m.FlowerLayout }))),
}
