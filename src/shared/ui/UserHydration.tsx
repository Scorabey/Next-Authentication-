'use server'

import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { ReactNode } from "react";
import { getQueryClient, getUser, userQueryKey } from "../lib";
import { cookies } from "next/headers";
import { ClearSession } from "./ClearSession";

export async function UserHydration({ children }: { children: ReactNode }) {
    const queryClient = getQueryClient()
    const cookie = (await cookies()).toString()

    await queryClient.prefetchQuery({
        queryKey: userQueryKey,
        queryFn: () => getUser(cookie)
    })
    
    return (
        <HydrationBoundary state={dehydrate(queryClient)}>
            {!queryClient.getQueryData(userQueryKey) && <ClearSession/>}
            {children}
        </HydrationBoundary>
    )
}