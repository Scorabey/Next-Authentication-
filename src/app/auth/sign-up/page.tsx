import { SignUpMenu } from "@/features/auth/ui/sign-up";
import { Spinner } from "@/shared";
import { Suspense } from "react";

export default function SignUpPage() {
    return (
        <Suspense fallback={<Spinner className="size-8"/>}>
            <SignUpMenu/>
        </Suspense>
    )
}