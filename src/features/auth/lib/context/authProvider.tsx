import { ReactNode } from "react"
import { MailProvider } from "@/features/auth"

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    return (
        <MailProvider>
            {children}
        </MailProvider>
    )
}