import { Store } from 'lucide-react'

interface ComingSoonProps {
  shopName?: string
}

/** Shown while the shop has no usable `SHOP_TYPE` (not configured, or newer than this build). */
export function ComingSoon({ shopName }: ComingSoonProps) {
  return (
    <main className="mx-auto flex min-h-svh w-full max-w-md flex-col items-center justify-center gap-3 px-4 text-center">
      <Store className="size-10 text-muted-foreground" aria-hidden />
      {shopName && <p className="text-sm text-muted-foreground">{shopName}</p>}
      <h1 className="text-2xl font-semibold">Coming Soon</h1>
      <p className="text-sm text-muted-foreground">Cửa hàng đang chuẩn bị, vui lòng quay lại sau.</p>
    </main>
  )
}
