import type { ComponentType } from 'react'

/**
 * A guest layout is the whole customer-facing page tree of one shop type.
 * Layouts compose shared pieces from `features/`, `components/` and `api/`.
 */
export type ShopLayout = ComponentType
