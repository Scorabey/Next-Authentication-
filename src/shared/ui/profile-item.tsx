'use client'

import { Avatar, Item, ItemContent, ItemDescription, ItemTitle } from "@/shared"
import { useUser } from "../lib/hooks/useUser"

export const ProfileItem = ({ ref, ...props }: React.ComponentProps<typeof Item>) => {
    const { data } = useUser()

    return (
        <Item ref={ref} variant={"muted"} className="w-56 py-1"{...props}>
            <Avatar/>
            <ItemContent className="flex flex-col gap-0.5">
                <ItemTitle className="text-sm">{data?.username}</ItemTitle>
                <ItemDescription className="text-[12px]">{data?.email}</ItemDescription>
            </ItemContent>
        </Item>
    )
}