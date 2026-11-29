"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import {
  INPUT_MODE,
  SignUpApi,
  SignUpDto,
  signUpSchema,
  toast,
  TOAST_TIMEOUT,
} from "@/shared";
import { zodResolver } from "@hookform/resolvers/zod";
import { AxiosError } from "axios";

const signUpApi = new SignUpApi();

export const useSignUp = () => {
  const queryClient = useQueryClient();
  const [signUpOpenDialog, setSignUpOpenDialog] = useState(false);
  const router = useRouter();

  const form = useForm<SignUpDto>({
    resolver: zodResolver(signUpSchema),
    mode: INPUT_MODE,
    defaultValues: {
      email: "",
      password: "",
      confirm: "",
    },
  });

  const closeDialog = useCallback(() => {
    setSignUpOpenDialog(false);
    form.reset();
  }, [form]);

  const mutation = useMutation<unknown, AxiosError, Omit<SignUpDto, "confirm">>(
    {
      mutationFn: (dto: Omit<SignUpDto, "confirm">) => signUpApi.signUp(dto),
      onSuccess: async () => {
        await queryClient.invalidateQueries({ queryKey: ["me"] });
        toast.add({
          title: "Sign-Up",
          description: "Registration was successful.",
          type: "success",
          timeout: TOAST_TIMEOUT,
        });
        toast.add({
          title: "Email",
          description: "Check your mail.",
          type: "info",
          timeout: TOAST_TIMEOUT,
        });
        closeDialog();
        router.push("/");
        router.refresh();
      },
      onError: (error) => {
        if (!error.response) {
          toast.add({
            title: "Network error",
            description:
              "There is no connection to the server, check the connection and try again.",
            type: "error",
            timeout: TOAST_TIMEOUT,
          });
        }
        switch (error.response?.status) {
          case 429:
            toast.add({
              description: "Too many request...",
              type: "error",
              timeout: TOAST_TIMEOUT,
            });
            break;
          case 409:
            form.setError("email", {
              type: "server",
              message: "Email already exist",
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
    },
  );

  return {
    mutation,
    form,
    closeDialog,
    hooks: {
        signUpOpenDialog,
        setSignUpOpenDialog
    }
  }
};
