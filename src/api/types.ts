/** Shop types this build has a layout for (see `src/layouts/registry.ts`). */
export type KnownShopType = 'food' | 'flower'

/** `GET /branch/public`. */
export interface PublicBranch {
  name: string
  /** `SHOP_TYPE` of the deployment; null = not configured. Any string: the backend may know types newer than this build. */
  shopType: string | null
}

/** Response shapes of `ibb_shop_backend` (`src/modules/guest/guest.types.ts`). */

export interface GuestTable {
  id: string
  name: string
}

export interface MenuCategory {
  id: string
  name: string
}

export interface MenuProduct {
  id: string
  categoryId: string | null
  name: string
  /** VND */
  price: number
  imageUrl: string | null
}

export interface GuestMenu {
  /** Shop name set by the admin; may be empty. */
  shopName: string
  categories: MenuCategory[]
  products: MenuProduct[]
}

export type OrderStatus = 'pending_confirmation' | 'confirmed' | 'paid' | 'cancelled'

export interface GuestOrderItem {
  productId: string
  name: string
  quantity: number
  /** Units staff already delivered to the table (0..quantity). */
  servedQuantity: number
  unitPrice: number
  notes: string | null
}

export interface GuestOrder {
  id: string
  status: OrderStatus
  total: number
  /** ISO timestamp */
  createdAt: string
  items: GuestOrderItem[]
}

export interface CreateOrderInput {
  /** Optional; the shop links it to a customer when staff confirm the order. */
  customerName?: string
  customerPhone?: string
  customerAddress?: string
  items: { productId: string; quantity: number; notes?: string }[]
}
