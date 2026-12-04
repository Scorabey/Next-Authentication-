import { defaultShouldDehydrateQuery, isServer, QueryClient } from "@tanstack/react-query"
import { cache } from "react";

function makeQueryClient() {
    return new QueryClient({
        defaultOptions: {
            queries: {
                staleTime: 60 * 1000
            },
            dehydrate: {
                shouldDehydrateQuery: (query) => 
                    defaultShouldDehydrateQuery(query) || query.state.status === "pending"
            }
        }
    })
}

let browserQueryClient: QueryClient | undefined

const getServerQueryClient = cache(makeQueryClient);

export function getQueryClient() {
    if(isServer) {
        return getServerQueryClient()
    }

    return (browserQueryClient ??= makeQueryClient())
}