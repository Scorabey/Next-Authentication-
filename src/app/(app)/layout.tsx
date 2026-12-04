import { UserHydration } from "@/shared";
import { BurgerMenu, Header } from "@/widgets";
import { ReactNode, Suspense } from "react";

export default async function HomeLayout({ children }: { children: ReactNode }) {
    return (
        <>
            <Suspense fallback={<h1>Loading...</h1>}>
                <UserHydration>
                    <Header/>
                    <BurgerMenu/>
                </UserHydration>
            </Suspense>
            <main className="pt-20">
                {children}
            </main>
        </>
    )
}