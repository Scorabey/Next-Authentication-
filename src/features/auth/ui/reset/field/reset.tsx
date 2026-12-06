"use client";

import {
  CustomTooltip,
  Eye,
  EyeButton,
  EyeSlash,
  Field,
  FieldGroup,
  Input,
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  Label,
  ResetDto,
} from "@/shared";
import { useState } from "react";
import { Controller, UseFormReturn } from "react-hook-form";

export const ResetField = ({ form }: { form: UseFormReturn<ResetDto> }) => {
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
                    aria-invalid={errors.password ? "true" : "false"}
                    {...field}
                  />
                  <InputGroupAddon>
                    <EyeButton
                      toolTipContent={<p>See password</p>}
                      variant={"ghost"}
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
        <p
          className="text-base text-red-400"
          style={{ display: errors.password ? "block" : "none" }}
        >
          {errors.password ? errors.password.message : ""}
        </p>
      </Field>
      <Field>
        <Label htmlFor="confirm">
          Confirm<span className="text-base text-red-400">*</span>
        </Label>
        <div className="flex flex-row gap-1">
          <CustomTooltip content={<p>Confirm the password</p>}>
            <Controller
              name="confirm"
              control={form.control}
              rules={{ required: "Confirm is required" }}
              render={({ field }) => (
                <InputGroup>
                  <InputGroupInput
                    id="confirm"
                    type={eye.confirmEye ? "text" : "password"}
                    placeholder="Confirm password..."
                    aria-invalid={errors.confirm ? "true" : "false"}
                    {...field}
                  />
                  <InputGroupAddon align={"inline-end"}>
                    <EyeButton
                      toolTipContent={<p>See confirm</p>}
                      variant={"ghost"}
                      onClick={() =>
                        setEye((prev) => ({
                          confirmEye: !prev.confirmEye,
                          passwordEye: prev.passwordEye,
                        }))
                      }
                    >
                      {eye.confirmEye ? (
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
        <p
          className="text-base text-red-400"
          style={{ display: errors.confirm ? "block" : "none" }}
        >
          {errors.confirm ? errors.confirm.message : ""}
        </p>
        <p
          className="text-base text-red-400"
          style={{ display: errors.form ? "block" : "none" }}
        >
          {errors.form ? errors.form.message : ""}
        </p>
      </Field>
      <p
        className="text-base text-red-400"
        style={{ display: errors.form ? "block" : "none" }}
      >
        {errors.form ? errors.form.message : ""}
      </p>
    </FieldGroup>
  );
};
