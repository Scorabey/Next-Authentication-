import { useQuery } from "@tanstack/react-query"
import { getUser, userQueryKey } from "../functions"
import { MINUTE } from "../config"

export const useUser = (cookies?: string) => {
    return useQuery({
        queryKey: userQueryKey,
        queryFn: () => getUser(cookies),
        staleTime: MINUTE * 15,
        refetchInterval: MINUTE * 20,
        refetchOnWindowFocus: true,
        refetchOnReconnect: true
    })
}