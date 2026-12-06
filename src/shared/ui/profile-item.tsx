import { Item, ItemContent, ItemTitle, Avatar, IUser } from "@/shared"

interface IProfileItem extends React.ComponentProps<typeof Item> {
    data: IUser
}

export const ProfileItem = ({ ref, data, ...props }: IProfileItem) => {
    const { username, avatar } = data

    return (
        <Item ref={ref} variant={"outline"} className="w-56 py-2 cursor-pointer"{...props}>
            {avatar
                ? (
                    <Avatar/>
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