import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
    const session = request.cookies.get("__Host-sid")

    if(!session) {
        return NextResponse.redirect(new URL('/auth/sign-up', request.url));
    }

    return null;
}

export const config = {
    matcher: ['/profile/:path*', '/auth/mail/:path*']
}