"use client"

import { FILTER_KEYS, type Filters, FilterKey  } from "@/types"
import { useRouter, usePathname, useSearchParams } from "next/navigation"

export function useQueryFilters() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const filters: Filters = {}
  for (const key of FILTER_KEYS) {
    const value = searchParams.get(key)
    if (value) filters[key] = value
  }

  const setFilters = (updates: Partial<Record<FilterKey, string | null>>, options?: { path?: string }) => {
  const params = new URLSearchParams(searchParams.toString())
  for (const [key, value] of Object.entries(updates)) {
    if (value) params.set(key, value)
    else params.delete(key)
  }
  const query = params.toString()
  const target = options?.path ?? pathname
  router.push(query ? `${target}?${query}` : target)
  }

  const setFilter = (key: FilterKey, value: string | null) => setFilters({ [key]: value })

  return { filters, setFilter, setFilters }
}