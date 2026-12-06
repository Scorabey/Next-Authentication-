'use client'

import { CustomTooltip, DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger, Item, SunIcon, toast, useMail, XMark, Check, MoonIcon, ProfileItem } from "@/shared"
import { useUser } from "../../shared/lib/hooks/useUser"
import { useEffect, useState } from "react"
import { useTheme } from "next-themes"

export const ProfileDropdown = ({ ref, ...props }: React.ComponentProps<typeof Item>) => {
    const { data } = useUser()
    const { verification } = useMail()
    const [mounted, setMounted] = useState(false)
    const { resolvedTheme, setTheme } = useTheme()

    useEffect(() => {
        setMounted(true)
    }, [])

    if(!data) {
        return;
    }

    const { email, emailVerified } = data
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
                render={<ProfileItem data={data} ref={ref} {...props}/>}
            />
            <DropdownMenuContent className="w-56" align="center">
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