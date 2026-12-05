'use client'

import { useUser } from "@/shared/lib/hooks/useUser"
import { ClearSession } from "@/shared/ui/ClearSession"
import { ReactNode } from "react"

export const HeaderRender = ({
    guest,
    auth
}: {
    guest: ReactNode,
    auth: ReactNode
}) => {
    const { data } = useUser()
    
    if(!data) {
        return (
            <>
                <ClearSession/>
                {guest}
            </>
        )
    }

    return <>{auth}</>
}