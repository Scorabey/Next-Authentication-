import { ForgotMenu } from "@/features/auth";
import { Spinner } from "@/shared";
import { Suspense } from "react";

export default function ForgotPage() {
    return (
        <Suspense fallback={<Spinner className="size-8"/>}>
            <ForgotMenu/>
        </Suspense>
    )
}