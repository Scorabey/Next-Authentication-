import { Suspense } from "react"
import ResetContent from "./reset-content"
import { Spinner } from "@/shared"
export default function ResetPage({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
    return (
        <Suspense fallback={<Spinner className="size-8"/>}>
            <ResetContent searchParams={searchParams}/>
        </Suspense>
    )
}