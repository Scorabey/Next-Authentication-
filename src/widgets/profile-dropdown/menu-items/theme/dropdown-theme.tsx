'use client'

import { CustomTooltip, DropdownMenuItem, MoonIcon, SunIcon } from "@/shared"
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"

export const DropdownTheme = () => {
    const [mounted, setMounted] = useState(false)
    const { resolvedTheme, setTheme } = useTheme()

    useEffect(() => {
        setMounted(true)
    }, [])

    return (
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
    )
}