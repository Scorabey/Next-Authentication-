'use client'

import { Check, CustomTooltip, DropdownMenuItem, toast, useMail, XMark } from "@/shared"
import { useUser } from "@/shared/lib/hooks/useUser"

export const DropdownMail = () => {
    const { data } = useUser()
    const { verification } = useMail()

    if(!data) {
        return;
    }

    const { emailVerified, email } = data
    const { mutate } = verification

    const onClick = () => {
        if(!emailVerified) {
            mutate()
        } else {
            toast.add({
                type: "info",
                description: "You already verified"
            })
        }
    }

    return (
        <CustomTooltip content={<p>{emailVerified ? "Verified" : "Verify email"}</p>}>
            <DropdownMenuItem
                className="flex flex-row justify-between"
                onClick={onClick}
            >
                {email}
                {emailVerified ? <Check className="stroke-green-600"/> : <XMark className="stroke-red-600"/>}
            </DropdownMenuItem>
        </CustomTooltip>
    )
}