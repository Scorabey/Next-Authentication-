import { useQuery } from "@tanstack/react-query"
import { getUser, userQueryKey } from "../functions"

export const useUser = (cookies?: string) => {
    return useQuery({
        queryKey: userQueryKey,
        queryFn: () => getUser(cookies)
    })
}