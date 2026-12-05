import { AuthHeader, GuestHeader, SkeletonHeader } from "@/widgets";
import { HeaderRender } from "@/widgets/header/header-render/header-render";
import { ReactNode, Suspense } from "react";

export default async function HomeLayout({ children }: { children: ReactNode }) {
    return (
        <>
            <Suspense fallback={<SkeletonHeader/>}>
                <HeaderRender auth={<AuthHeader/>} guest={<GuestHeader/>}/>
            </Suspense>
            <main className="pt-20">
                {children}
            </main>
        </>
    )
}