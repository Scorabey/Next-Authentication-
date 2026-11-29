import { UseMutationResult } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { HTMLAttributes, ReactNode } from "react";
import { MailDto } from "../mail";

export interface buttonProps extends HTMLAttributes<HTMLButtonElement> {
  variant:
    | "default"
    | "destructive"
    | "ghost"
    | "link"
    | "outline"
    | "secondary";
  children: ReactNode;
}

export interface IMailContext {
  mutation: {
    verify: UseMutationResult<unknown, AxiosError, MailDto>;
    verification: UseMutationResult<unknown, AxiosError, void>;
  }
}