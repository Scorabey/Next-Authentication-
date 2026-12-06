import { Item, ItemContent, ItemTitle, Avatar, IUser } from "@/shared"
import Image from "next/image"

interface IProfileItem extends React.ComponentProps<typeof Item> {
    data: IUser
}

export const ProfileItem = ({ ref, data, ...props }: IProfileItem) => {
    const { username, avatar } = data

    return (
        <Item ref={ref} variant={"outline"} className="w-56 py-2 cursor-pointer"{...props}>
            {avatar
                ? (
                    <Image src={avatar} alt="avatar" width={24} height={24} className="rounded-full"/>
                )
                : (
                    <Avatar/>
                )}
            <ItemContent className="flex flex-col gap-0.5">
                <ItemTitle className="text-sm select-none">{username}</ItemTitle>
            </ItemContent>
        </Item>
    )
}