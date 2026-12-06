'use server'

import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query"
import { cookies } from "next/headers"
import { ReactNode } from "react"
import { getUser, userQueryKey } from "../lib"

export async function UserHydratation({ children }: { children: ReactNode }) {
    const queryClient = new QueryClient()
    const coociesStore = await cookies()

    await queryClient.prefetchQuery({
        queryKey: userQueryKey,
        queryFn: () => getUser(coociesStore.toString())
    })
    
    return (
        <HydrationBoundary state={dehydrate(queryClient)}>
            {children}
        </HydrationBoundary>
    )
}