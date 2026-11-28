import { SignInMenu } from "@/features/auth/ui/sign-in";
import { Spinner } from "@/shared";
import { Suspense } from "react";

export default function SignInPage() {
    return (
        <Suspense fallback={<Spinner className="size-8"/>}>
            <SignInMenu />
        </Suspense>
    )
}