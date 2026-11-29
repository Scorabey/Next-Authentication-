import { ReactNode } from "react"
import { SignUpProvider, ForgotProvider, ResetProvider, MailProvider } from "@/features/auth"

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    return (
        <SignUpProvider>
            <ForgotProvider>
                <ResetProvider>
                    <MailProvider>
                        {children}
                    </MailProvider>
                </ResetProvider>
            </ForgotProvider>
        </SignUpProvider>
    )
}