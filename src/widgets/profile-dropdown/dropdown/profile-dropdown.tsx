import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuLabel, DropdownMenuTrigger, Item, ProfileItem } from "@/shared"
import {  } from "@/shared"
import { DropdownMail, DropDownSignOut } from "../menu-items"
import { DropdownTheme } from "../menu-items/theme/dropdown-theme"

export const ProfileDropdown = ({ ref, ...props }: React.ComponentProps<typeof Item>) => {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger
                nativeButton={false}
                render={<ProfileItem ref={ref} {...props}/>}
            />
            <DropdownMenuContent className="w-56" align="center">
                <DropdownMenuGroup>
                    <DropdownMenuLabel>My Account</DropdownMenuLabel>
                    <DropdownMail/>
                    <DropdownTheme/>
                    <DropDownSignOut/>
                </DropdownMenuGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}