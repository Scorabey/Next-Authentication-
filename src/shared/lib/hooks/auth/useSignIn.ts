'use client'

import { INPUT_MODE, SignInApi, SignInDto, signInSchema, toast, TOAST_TIMEOUT } from "@/shared"
import { zodResolver } from "@hookform/resolvers/zod"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { AxiosError } from "axios"
import { useRouter } from "next/navigation"
import { useCallback, useState } from "react"
import { useForm } from "react-hook-form"

const signInApi = new SignInApi()

export const useSignIn = () => {
    const queryClient = useQueryClient()
    const [signInOpenDialog, setSignInOpenDialog] = useState<boolean>(false)
    const router = useRouter()

    const form = useForm<SignInDto>({
        resolver: zodResolver(signInSchema),
        mode: INPUT_MODE,
        defaultValues: { 
        email: "",
        password: ""
        }
    })

    const closeDialog = useCallback(() => {
        setSignInOpenDialog(false)
        form.reset()
    }, [form])

    const mutation = useMutation<unknown, AxiosError, SignInDto>({
        mutationFn: (dto: SignInDto) => signInApi.signIn(dto),
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ['me'] })
            toast.add({
                title: "Sign-In",
                description: "Login was successfully",
                type: "success",
                timeout: TOAST_TIMEOUT
            });
            closeDialog()
            router.push('/')
            router.refresh()
        },
        onError: (error) => {
            if(!error.response) {
                toast.add({
                    title: "Network error",
                    description: "There is no connection to the server, check the connection and try again.",
                    type: "error",
                    timeout: TOAST_TIMEOUT
                })
            }
            switch(error.response?.status) {
                case 429:
                    toast.add({
                        description: "Too many request...",
                        type: "error",
                        timeout: TOAST_TIMEOUT
                    })
                    break
                case 401: 
                    form.setError("form", {
                        type: "server",
                        message: "Invalid email or password"
                    })
                    break
                default:
                    form.setError("form", {
                        type: "server",
                        message: `Code: ${error.response?.status} Error: ${error.response?.statusText}`
                    })
            }
        }
    })

    return {
        form,
        mutation,
        closeDialog,
        hooks: {
            signInOpenDialog,
            setSignInOpenDialog
        }
    };
}