'use client'

import { Item, ItemContent, ItemTitle, useUser } from "@/shared"
import { ProfileAvatar } from "./profile-avatar"

export const ProfileItem = ({ ref, ...props }: React.ComponentProps<typeof Item>) => {
    const { data, isLoading } = useUser()

    if(!data) {
        return;
    }

    const { username, avatar } = data

    return (
        <Item ref={ref} variant={"outline"} className="w-56 py-2 cursor-pointer"{...props}>
            <ProfileAvatar avatar={avatar} isLoading={isLoading}/>
            <ItemContent className="flex flex-col gap-0.5">
                <ItemTitle className="text-sm select-none">{username}</ItemTitle>
            </ItemContent>
        </Item>
    )
}

