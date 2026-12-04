'use server'

import { cookies } from "next/headers";

export async function clearSession() {
    (await cookies()).delete({ name: "__Host-sid", path: '/', secure: true })
}