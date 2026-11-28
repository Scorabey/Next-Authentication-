import { Suspense } from "react";
import MailContent from "./mail-content";
import { Spinner } from "@/shared";

export default function MailPage({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
    return (
        <Suspense fallback={<Spinner className="size-8"/>}>
            <MailContent searchParams={searchParams}/>
        </Suspense>
    )
}