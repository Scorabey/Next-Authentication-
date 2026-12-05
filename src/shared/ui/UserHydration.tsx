'use server'

import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { getQueryClient, getUser, userQueryKey } from "../lib";
import { cookies } from "next/headers";
import { ClearSession } from "./ClearSession";
import { AuthHeader, BurgerMenu, GuestHeader } from "@/widgets";

export async function UserHydration() {
    const queryClient = getQueryClient()
    const cookie = (await cookies()).toString()

    await queryClient.prefetchQuery({
        queryKey: userQueryKey,
        queryFn: () => getUser(cookie)
    })
    
    const user = !queryClient.getQueryData(userQueryKey) && <ClearSession/>

    return (
        <HydrationBoundary state={dehydrate(queryClient)}>
            {user 
                ? (
                    <>
                        <AuthHeader/>
                        <BurgerMenu/>
                    </>
                )
                : (
                    <>
                        <GuestHeader/>
                        <ClearSession/>
                    </>
                )}
        </HydrationBoundary>
    )
}