import { useQuery } from '@tanstack/react-query'
import { apiClient } from '@/api/client'
import { queryKeys } from '@/api/query-keys'
import { API_ROUTES } from '@/api/routes'
import type { PublicBranch } from '@/api/types'

export async function getPublicBranch() {
  const { data } = await apiClient.get<PublicBranch>(API_ROUTES.publicBranch)
  return data
}

/** Shop name and type (`SHOP_TYPE`), available before any table/menu is loaded. */
export function usePublicBranch() {
  return useQuery({
    queryKey: queryKeys.publicBranch,
    queryFn: getPublicBranch,
    staleTime: 60_000,
  })
}
