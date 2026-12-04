import { UserApi } from "../api";
import { IUser } from "../schemas";

export const userQueryKey = ["me"] as const;

const userApi = new UserApi()

export async function getUser(cookies?: string): Promise<IUser | null> {
    return (await userApi.me(cookies)) ?? null
}