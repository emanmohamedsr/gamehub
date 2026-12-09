"use client"

import { ALLOWED_PARAMETERS, AllowedParameter } from "@/types"
import { useRouter, usePathname, useSearchParams } from "next/navigation"

export type Filters = Partial<Record<AllowedParameter, string>>

export function useQueryFilters() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const filters: Filters = {}
  for (const key of ALLOWED_PARAMETERS) {
    const value = searchParams.get(key)
    if (value) filters[key] = value
  }

  const setFilter = (key: AllowedParameter, value: string | null) => {
    const params = new URLSearchParams(searchParams.toString())
    if (value) params.set(key, value)
    else params.delete(key)
    const query = params.toString()
    router.push(query? `${pathname}?${query}` : pathname)
  }

  return { filters, setFilter }
}