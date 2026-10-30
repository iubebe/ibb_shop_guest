import { Suspense } from 'react'
import { usePublicBranch } from '@/api/hooks'
import { ComingSoon } from '@/components/coming-soon'
import { Button } from '@/components/ui/button'
import { LAYOUTS } from '@/layouts/registry'

function Splash() {
  return (
    <main className="mx-auto flex min-h-svh w-full max-w-md items-center justify-center px-4">
      <div className="h-12 w-40 animate-pulse rounded-md bg-muted" />
    </main>
  )
}

/** Picks the layout the admin chose in the first setup; "Coming Soon" until then. */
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

  const { shopType, setupCompleted, name } = branch.data
  if (!setupCompleted || !shopType) return <ComingSoon shopName={name} />

  const Layout = LAYOUTS[shopType]
  return (
    <Suspense fallback={<Splash />}>
      <Layout />
    </Suspense>
  )
}
