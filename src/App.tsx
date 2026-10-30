import { createElement, Suspense } from 'react'
import { usePublicBranch } from '@/api/hooks'
import { ComingSoon } from '@/components/coming-soon'
import { Button } from '@/components/ui/button'
import { getLayout } from '@/layouts/registry'

function Splash() {
  return (
    <main className="mx-auto flex min-h-svh w-full max-w-md items-center justify-center px-4">
      <div className="h-12 w-40 animate-pulse rounded-md bg-muted" />
    </main>
  )
}

/** Picks the layout of the deployment's `SHOP_TYPE`; "Coming Soon" when there is none. */
export default function App() {
  const branch = usePublicBranch()

  if (branch.isPending) return <Splash />
  if (branch.isError) {
    return (
      <main className="mx-auto flex min-h-svh w-full max-w-md flex-col items-center justify-center gap-3 px-4 text-center">
        <p className="text-base font-medium">Không kết nối được máy chủ.</p>
        <Button className="min-h-11" onClick={() => void branch.refetch()}>
          Thử lại
        </Button>
      </main>
    )
  }

  const { shopType, name } = branch.data
  const Layout = shopType ? getLayout(shopType) : undefined
  // No type configured, or one this build has no layout for yet: never a blank page.
  if (!Layout) return <ComingSoon shopName={name} />

  return (
    <Suspense fallback={<Splash />}>
      {/* Layouts are module-level constants, so the element type is stable across renders. */}
      {createElement(Layout)}
    </Suspense>
  )
}
