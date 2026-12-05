import { UserHydration } from "@/shared";
import { AuthHeader, BurgerMenu, NoAuthHeader, SkeletonHeader } from "@/widgets";
import { ReactNode, Suspense } from "react";

export default async function HomeLayout({ children }: { children: ReactNode }) {
    return (
        <>
            <Suspense fallback={<SkeletonHeader/>}>
                <UserHydration>
                    <AuthHeader/>
                    <BurgerMenu/>
                </UserHydration>
            </Suspense>
            <main className="pt-20">
                {children}
            </main>
        </>
    )
}