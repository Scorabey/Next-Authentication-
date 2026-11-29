'use client'

import { ForgotApi, ForgotDto, forgotSchema, INPUT_MODE, NetworkError, toast, TOAST_TIMEOUT } from "@/shared"
import { zodResolver } from "@hookform/resolvers/zod"
import { useMutation } from "@tanstack/react-query"
import { AxiosError } from "axios"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"

const forgotApi = new ForgotApi()

export const useForgot = () => {
    const router = useRouter()

    const form = useForm<ForgotDto>({
        resolver: zodResolver(forgotSchema),
        mode: INPUT_MODE,
        defaultValues: { 
        email: ""
        }
    })

    const mutation = useMutation<unknown, AxiosError, ForgotDto>({
        mutationFn: (dto: ForgotDto) => forgotApi.forgot(dto),
        onSuccess: () => {
            form.reset()
            router.push('/auth/sign-in')
            router.refresh()
            toast.add({
                description: "Check your mail.",
                type: "info",
            })
        },
        onError: (error) => {
            NetworkError(error)
            switch(error.response?.status) {
                case 429:
                    toast.add({
                        type: "error",
                        description: "Too many request...",
                        timeout: TOAST_TIMEOUT
                    })
                    break;
                case 404:
                    form.setError("email", {
                        type: "server",
                        message: "Email not found"
                    })
                    break;
                case 403:
                    form.setError("form", {
                        type: "server",
                        message: "Email not verified or user blocked"
                    })
                    break;
                case 409:
                    toast.add({
                        type: "info",
                        description: "We have already sent you a confirmation email, please wait or check your spam.",
                        timeout: TOAST_TIMEOUT
                    })
                    break;
                case 503:
                    toast.add({
                        type: "error",
                        description: "Sorry! The mail service is not working.",
                        timeout: TOAST_TIMEOUT
                    })
                    break;
                default:
                    form.setError("form", {
                        type: "server",
                        message: "Something went wrong..."
                    })
                    break;
                }
        }
    })

    return {
        form,
        mutation
    }
}