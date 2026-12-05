'use client'

import { Avatar, CustomTooltip, DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger, Item, ItemContent, ItemTitle, SunIcon, toast, useMail, XMark, Check, MoonIcon } from "@/shared"
import { useUser } from "../lib/hooks/useUser"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { useTheme } from "next-themes"

export const ProfileItem = ({ ref, ...props }: React.ComponentProps<typeof Item>) => {
    const router = useRouter()
    const { data } = useUser()
    const { verification } = useMail()
    const [mounted, setMounted] = useState(false)
    const { resolvedTheme, setTheme } = useTheme()

    useEffect(() => {
        setMounted(true)
    }, [])

    if(!data) {
        router.replace('/auth/sign-in')
        toast.add({
            type: "error",
            description: "Please sign-in to your account"
        })
        return null;
    }

    const { accountId, avatar, createdAt, description, email, emailVerified, id, role, updatedAt, username } = data
    const { mutate } = verification

    const onClick = () => {
        if(!emailVerified) {
            mutate()
        }
        toast.add({
            type: "info",
            description: "You already verified"
        })
    }

    return (
        <DropdownMenu>
            <DropdownMenuTrigger
                nativeButton={false}
                render={
                    <Item ref={ref} variant={"outline"} className="w-56 py-2 cursor-pointer"{...props}>
                        <Avatar/>
                        <ItemContent className="flex flex-col gap-0.5">
                            <ItemTitle className="text-sm select-none">{username}</ItemTitle>
                        </ItemContent>
                    </Item>
                }
            />
            <DropdownMenuContent className="w-56" align="end">
                <DropdownMenuGroup>
                    <DropdownMenuLabel>My Account</DropdownMenuLabel>
                    <CustomTooltip content={<p>{emailVerified ? "Verified" : "Verify email"}</p>}>
                        <DropdownMenuItem 
                            className="flex flex-row justify-between"
                            onClick={onClick}
                        >
                            {email}
                            {emailVerified ? <Check className="stroke-green-600"/> : <XMark className="stroke-red-600"/>}
                        </DropdownMenuItem>
                    </CustomTooltip>
                    <CustomTooltip content={<p>Toggle theme</p>}>
                        <DropdownMenuItem
                            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
                            aria-label="toggle-theme"
                        >
                            {mounted 
                            ? (resolvedTheme === "dark" 
                                ? (
                                    <>
                                    <SunIcon className={"stroke-foreground"} />
                                    <p>Light</p>
                                    </>
                                )
                                : (
                                    <>
                                    <MoonIcon className={"stroke-foreground"} />
                                    <p>Dark</p>
                                    </>
                                ))
                            : (<span className="size-4" />)}
                        </DropdownMenuItem>
                    </CustomTooltip>
                </DropdownMenuGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}