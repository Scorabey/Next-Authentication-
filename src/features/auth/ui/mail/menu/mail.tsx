'use client'

import { Button, Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, CheckBadge, CustomTooltip, XBadge, useMail } from "@/shared"
import { LoadingCard } from "@/widgets"
import { useEffect, useRef } from "react"

export const MailMenu = ({
  token
}: {
  token: string
}) => {
    const { verify, verification } = useMail()
    const { mutate, isSuccess, isPending, isIdle } = verify
    const called = useRef(false)

    useEffect(() => {
        if(called.current) return
        called.current = true
        mutate({ token })
    }, [mutate, token])

    if(isPending || isIdle) return <LoadingCard/> // Pending State

    if(isSuccess) // Success State
        return (
            <Card
                className="min-w-96 min-h-fit"
            >
                <CardHeader className="flex flex-col gap-4 justify-center items-center">
                    <CheckBadge className="fill-green-600" width={128} height={128}/>
                </CardHeader>
                <CardContent
                    className="flex flex-col gap-2 justify-center items-center"
                >
                    <CardTitle className="text-4xl">Email confirmed</CardTitle>
                    <CardDescription className="text-xl text-center">Your email address has been successfully verified.<br/>You'll receive notifications and can recover your account access using this address.</CardDescription>
                </CardContent>
            </Card>
        )

    return (
        <Card
            className="min-w-96 min-h-fit"
        >
            <CardHeader className="flex flex-col gap-4 justify-center items-center">
                <XBadge className="fill-red-600" width={128} height={128}/>
            </CardHeader>
            <CardContent
                className="flex flex-col gap-2 justify-center items-center"
            >
                <CardTitle className="text-4xl">Email not confirmed</CardTitle>
                <CardDescription className="text-xl text-center">Your email address hasn't been verified yet.<br/>Check your inbox for the confirmation link, or request a new one below.</CardDescription>
            </CardContent>
            <CardFooter className="w-full flex justify-center">
                <CustomTooltip content={<p>Send email again</p>}>
                    <Button
                        variant={"default"}
                        onClick={() => verification.mutate()}
                    >
                        Send again
                    </Button>
                </CustomTooltip>
            </CardFooter>
        </Card>
    )
}