"use client";

import {
  SignInDto,
  Button,
  CustomTooltip,
  Eye,
  EyeButton,
  EyeSlash,
  Field,
  FieldGroup,
  Input,
  Label,
  OIDCGroup,
  InputGroup,
  InputGroupInput,
  InputGroupAddon,
} from "@/shared";
import Link from "next/link";
import { useState } from "react";
import { Controller, UseFormReturn } from "react-hook-form";

interface ISignInField {
  form: UseFormReturn<SignInDto>;
  onCloseDialog: () => void;
}

export const SignInField = ({ form, onCloseDialog }: ISignInField) => {
  const [eye, setEye] = useState({
    passwordEye: false,
    confirmEye: false,
  });

  const {
    formState: { errors },
  } = form;

  return (
    <FieldGroup className="flex flex-col gap-3">
      <Field>
        <Label htmlFor="email">
          Email<span className="text-base text-red-400">*</span>
        </Label>
        <CustomTooltip content={<p>Enter your email</p>}>
          <Controller
            name="email"
            rules={{ required: "Email is required" }}
            control={form.control}
            render={({ field }) => (
              <Input
                id="email"
                type="email"
                placeholder="example@gmail.com"
                {...field}
              />
            )}
          />
        </CustomTooltip>
        <p
          className="text-base text-red-400"
          style={{ display: errors.email ? "block" : "none" }}
        >
          {errors.email ? errors.email.message : ""}
        </p>
      </Field>
      <Field>
        <Label htmlFor="password">
          Password<span className="text-base text-red-400">*</span>
        </Label>
        <div className="flex flex-row gap-1">
          <CustomTooltip content={<p>Enter your password</p>}>
            <Controller
              name="password"
              rules={{ required: "Password is required" }}
              control={form.control}
              render={({ field }) => (
                <InputGroup>
                  <InputGroupInput
                    id="password"
                    type={eye.passwordEye ? "text" : "password"}
                    placeholder="Enter password..."
                    {...field}
                  />
                  <InputGroupAddon align={"inline-end"}>
                    <EyeButton
                      variant={"ghost"}
                      toolTipContent={<p>See password</p>}
                      onClick={() =>
                        setEye((prev) => ({
                          confirmEye: prev.confirmEye,
                          passwordEye: !prev.passwordEye,
                        }))
                      }
                    >
                      {eye.passwordEye ? (
                        <Eye className="stroke-foreground size-4" />
                      ) : (
                        <EyeSlash className="stroke-foreground size-4" />
                      )}
                    </EyeButton>
                  </InputGroupAddon>
                </InputGroup>
              )}
            />
          </CustomTooltip>
        </div>
        <Link
          href={"/auth/forgot"}
          className="!w-fit"
        >
          <Button
            variant={"link"}
            className={"cursor-pointer"}
            onClick={() => onCloseDialog()}
          >
            Forgout password?
          </Button>
        </Link>
      </Field>
      <p
        className="text-base text-red-400"
        style={{ display: errors.form ? "block" : "none" }}
      >
        {errors.form ? errors.form.message : ""}
      </p>
      <OIDCGroup className="w-full flex justify-center items-center gap-2" />
    </FieldGroup>
  );
};
