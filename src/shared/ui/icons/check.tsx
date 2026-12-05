import { IIcon } from "@/shared"

export const Check = ({ width = 24, height = 24, className = "", ...props }: IIcon) => {
    return (
        <svg 
            width={width} 
            height={height} 
            className={className} 
            stroke="currentColor"
            viewBox="0 0 24 24" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg" 
            {...props}
        >
            <path d="M4.5 12.75L10.5 18.75L19.5 5.25" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
    )
}