import { ReactNode } from "react"
import { ResetProvider, MailProvider } from "@/features/auth"

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    return (
        <ResetProvider>
            <MailProvider>
                {children}
            </MailProvider>
        </ResetProvider>
    )
}