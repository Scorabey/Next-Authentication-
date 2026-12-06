'use client'

import { useMutation } from "@tanstack/react-query";
import { SignOutApi } from "../../api";
import { useRouter } from "next/navigation";

const signOutApi = new SignOutApi()

export const useSignOut = () => {
    const router = useRouter()

    const signOut = useMutation({
        mutationKey: ["me", "sign-out"],
        mutationFn: () => signOutApi.signOut(),
        onSuccess: () => {
            router.refresh()
        }
    })

    return {
        signOut
    };
}