import { ReactNode } from "react"
import { ForgotProvider, ResetProvider, MailProvider } from "@/features/auth"

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    return (
        <ForgotProvider>
            <ResetProvider>
                <MailProvider>
                    {children}
                </MailProvider>
            </ResetProvider>
        </ForgotProvider>
    )
}