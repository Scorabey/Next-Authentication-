'use client'

import { Button, Spinner, Card, CardHeader, CardTitle, CardDescription, CardAction, CardContent, CardFooter, CustomTooltip } from "@/shared"
import Link from "next/link"
import { SignInField } from "../field"
import { SubmitHandler } from "react-hook-form"
import { useSignIn, SignInDto } from "@/shared"

export const SignInMenu = () => {
    const { mutation, form, closeDialog } = useSignIn()
    const { isPending, mutate } = mutation;
    const { handleSubmit } = form;

    const onSubmit: SubmitHandler<SignInDto> = (data) => {
    mutate({
        email: data.email,
        password: data.password
    })
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
        <Card
            className="min-w-96 min-h-fit"
        >
            <CardHeader>
                <CardTitle className="text-lg">Welcome back</CardTitle>
                <CardDescription>Enter your email and password to access your dashboard.</CardDescription>
                <CardAction>
                    <CustomTooltip content={<p>Go to sign-up</p>}>
                        <Link
                            href={'/auth/sign-up'}
                        >
                            <Button variant={"ghost"}>Sign-Up</Button>
                        </Link>
                    </CustomTooltip>
                </CardAction>
            </CardHeader>
            <CardContent>
                <SignInField form={form} onCloseDialog={closeDialog}/>
            </CardContent>
            <CardFooter className="flex-col gap-2"  >
                <CustomTooltip content={<p>Sign-in application</p>}>
                    <Button
                        type="submit"
                        variant={"default"}
                        disabled={isPending}
                        className={`${isPending ? "cursor-progress" : ""} w-full`}
                    >
                    {isPending ? <Spinner/> : 'Sign-In'}
                </Button>
                </CustomTooltip>
            </CardFooter>
        </Card>
        </form>
    )
}