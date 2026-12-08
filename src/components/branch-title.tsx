import { useEffect } from 'react'
import { usePublicBranch } from '@/api/hooks'

/** Keeps the browser tab title on the shop name (index.html holds the fallback). */
export function BranchTitle() {
  const name = usePublicBranch().data?.name
  useEffect(() => {
    if (name) document.title = name
  }, [name])
  return null
}
