"use client";

import {
  INPUT_MODE,
  NetworkError,
  SignInApi,
  SignInDto,
  signInSchema,
  toast,
  TOAST_TIMEOUT,
} from "@/shared";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import { useForm } from "react-hook-form";

const signInApi = new SignInApi();

export const useSignIn = () => {
  const queryClient = useQueryClient();
  const [signInOpenDialog, setSignInOpenDialog] = useState<boolean>(false);
  const router = useRouter();

  const form = useForm<SignInDto>({
    resolver: zodResolver(signInSchema),
    mode: INPUT_MODE,
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const closeDialog = useCallback(() => {
    setSignInOpenDialog(false);
    form.reset();
  }, [form]);

  const mutation = useMutation<unknown, AxiosError, SignInDto>({
    mutationFn: (dto: SignInDto) => signInApi.signIn(dto),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["me"] });
      toast.add({
        title: "Sign-In",
        description: "Login was successfully",
        type: "success",
        timeout: TOAST_TIMEOUT,
      });
      closeDialog();
      router.push("/");
      router.refresh();
    },
    onError: (error) => {
      NetworkError(error)
      switch (error.response?.status) {
        case 429:
          toast.add({
            description: "Too many request...",
            type: "error",
            timeout: TOAST_TIMEOUT,
          });
          break;
        case 401:
          form.setError("form", {
            type: "server",
            message: "Invalid email or password",
          });
          break;
        case 403:
          toast.add({
            description: "Account blocked",
            type: "error",
            timeout: TOAST_TIMEOUT,
          });
          break;
        case 423:
          toast.add({
            description: "The account is temporarily unavailable, please try again later.",
            type: "error",
            timeout: TOAST_TIMEOUT,
          });
          break;
        default:
          form.setError("form", {
            type: "server",
            message: "Something went wrong...",
          });
          break;
      }
    },
  });

  return {
    form,
    mutation,
    closeDialog,
    hooks: {
      signInOpenDialog,
      setSignInOpenDialog,
    },
  };
};
