import Link from "next/link"
import { BurgerButton, CustomTooltip, InputGroup, InputGroupAddon, InputGroupInput, Item, ListIcon, Logo, Search, ThemeToggle, ProfileItem } from "@/shared"

export const AuthHeader = () => {
    return (
        <header
            className="fixed top-0 left-0 right-0 border-b border-b-border shadow-md shadow-foreground/20 backdrop-blur-lg bg-background/20"
        >
            <div
                className="container mx-auto h-fit flex flex-row justify-between items-center px-4"
            >
                <div
                    className="py-4"
                >
                    <CustomTooltip content={<p>Logo</p>} side="top">
                        <Link
                            href={"/"}
                        >
                            <Logo className="fill-foreground"/>
                        </Link>
                    </CustomTooltip>
                </div> {/* Logo */}
                    <CustomTooltip content={<p>Search other users</p>}>
                        <InputGroup className="max-w-96">
                            <InputGroupInput placeholder="Search..."/>
                            <InputGroupAddon>
                                <Search/>
                            </InputGroupAddon>
                            <InputGroupAddon align={"inline-end"}>results</InputGroupAddon>
                        </InputGroup>
                    </CustomTooltip>
                <div
                    className="hidden md:flex flex-row gap-2"
                >
                    <CustomTooltip content={<p>Pofile info</p>}>
                        <ProfileItem />
                    </CustomTooltip>
                </div>
                <BurgerButton
                    variant={"outline"}
                >
                    <ListIcon className="stroke-foreground" />
                </BurgerButton>
            </div>
        </header>
    )
}