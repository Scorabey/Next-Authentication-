'use client'

import { CustomTooltip, Field, FieldGroup, Input, Label, ForgotDto } from "@/shared"
import { Controller, UseFormReturn } from "react-hook-form"

export const ForgotField = ({ form }: { form:UseFormReturn<ForgotDto> }) => {
    const { formState: { errors } } = form

    return (
        <FieldGroup
            className="flex flex-col gap-3"
        >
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
                        placeholder="example@gmail.com"
                        aria-invalid={errors.email ? "true" : "false"}
                        {...field}
                        />
                    )}
                />
            </CustomTooltip>
            <p className="text-base text-red-400" style={{ display: errors.email ? "block" : "none" }}>{errors.email ? errors.email.message : ""}</p>
        </Field>
        </FieldGroup>
    )
}