'use client'

import { INPUT_MODE, NetworkError, ResetApi, ResetDto, resetSchema, toast } from "@/shared";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

const resetApi = new ResetApi()

export const useReset = () => {
    const router = useRouter()

    const form = useForm<ResetDto>({
        resolver: zodResolver(resetSchema),
        mode: INPUT_MODE,
        defaultValues: {
            password: "",
            token: "",
            confirm: ""
        }
    })

    const mutation = useMutation<unknown, AxiosError, Omit<ResetDto, "confirm">>({
        mutationFn: (dto: Omit<ResetDto, "confirm">) => resetApi.reset(dto),
        onSuccess: () => {
            form.reset()
            toast.add({
                description: "Password reset was successfully",
                type: "success"
            })
            router.push("/auth/sign-in")
            router.refresh()
        },
        onError: (error) => {
            NetworkError(error)
            switch(error.response?.status) {
                case 429:
                    form.setError("form", {
                        type: "server",
                        message: "Too many request"
                    })
                    break;
                case 400:
                    toast.add({
                        description: "The link has expired or is invalid",
                        type: "error"
                    })
                    break;
                case 401:
                    toast.add({
                        description: "The link has expired or is invalid",
                        type: "error"
                    })
                    break;
                case 410:
                    toast.add({
                        description: "The link has expired or is invalid",
                        type: "error"
                    })
                    break;
                case 403:
                    toast.add({
                        description: "Account blocked",
                        type: "error"
                    })
                    break;
                case 422:
                    form.setError("form", {
                        type: "server",
                        message: "Registration failed. Some of the data is incorrect or doesn't meet our requirements."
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