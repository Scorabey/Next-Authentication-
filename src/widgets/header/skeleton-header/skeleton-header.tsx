import { Skeleton } from "@/shared"

export const SkeletonHeader = () => {
    return (
        <header
            className="fixed top-0 left-0 right-0 border-b border-b-border shadow-md shadow-muted/40 backdrop-blur-lg bg-muted/40"
        >
            <div
                className="container mx-auto h-fit flex flex-row justify-between items-center px-4 py-5"
            >
                    <div>
                        <Skeleton className="w-32 h-10"/>
                    </div>
                    <div>
                        <Skeleton className="w-96 h-9"/>
                    </div>
                    <div className="flex flex-row gap-2">
                        <Skeleton className="w-16 h-9"/>
                        <Skeleton className="w-16 h-9"/>
                        <Skeleton className="w-9 h-9 rounded-full"/>
                    </div>
            </div>
        </header>
    )
}