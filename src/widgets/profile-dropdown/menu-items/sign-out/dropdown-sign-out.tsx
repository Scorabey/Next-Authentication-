'use client'

import { CustomTooltip, DropdownMenuItem, SignOutIcon, useSignOut } from "@/shared"

export const DropDownSignOut = () => {
    const { signOut: { mutate } } = useSignOut()

    const onClick = () => {
        mutate()
    }

    return (
        <CustomTooltip content={<p>Sign-out</p>}>
            <DropdownMenuItem onClick={onClick}>
                <SignOutIcon/> Sign Out
            </DropdownMenuItem>
        </CustomTooltip>
    )
}