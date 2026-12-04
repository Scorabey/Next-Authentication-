'use client'

import { useEffect } from "react"
import { clearSession } from "../lib"
import { useRouter } from "next/navigation"

export const ClearSession = () => {
  const router = useRouter()

  useEffect(() => {
    let cancelled = false

    clearSession().finally(() => {
      if (!cancelled) router.replace('/')
    })

    return () => {
      cancelled = true
    }
  }, [router])

  return null
}