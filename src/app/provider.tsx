'use client'

import { TooltipProvider, getQueryClient } from '@/shared';
import { QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { ThemeProvider } from 'next-themes'
import { ReactNode } from "react";

export default function Providers({ children }: { children: ReactNode }) {
    const queryClient = getQueryClient()
    
    return (
        <QueryClientProvider client={queryClient}>
            <ThemeProvider attribute={'class'} defaultTheme='light' enableSystem>
                <TooltipProvider>
                    {children}
                </TooltipProvider>
            </ThemeProvider>
            <ReactQueryDevtools initialIsOpen={false}/>
        </QueryClientProvider>
    )
}