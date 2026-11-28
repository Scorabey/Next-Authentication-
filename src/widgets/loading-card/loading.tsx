import { Card, CardContent, CardDescription, CardHeader, CardTitle, Spinner } from "@/shared"

export const LoadingCard = () => {
    return (
        <Card
            className="min-w-96 min-h-fit"
        >
            <CardHeader className="flex flex-col gap-4 justify-center items-center">
                <Spinner className="size-12"/>
            </CardHeader>
            <CardContent
                className="flex flex-col gap-2 justify-center items-center"
            >
                <CardTitle className="text-4xl">Loading…</CardTitle>
                <CardDescription className="text-xl text-center">Please wait a moment while we get everything ready.</CardDescription>
            </CardContent>
        </Card>
    )
}