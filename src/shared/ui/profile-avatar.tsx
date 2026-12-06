'use client'

import Image from "next/image";
import { Avatar } from "./icons";
import { Skeleton } from "./skeleton";
import { useState } from "react";

export const ProfileAvatar = ({ avatar, isLoading }: { avatar: string, isLoading: boolean }) => {
    const [imgLoaded, setImgLoaded] = useState(false);
    const [imgError, setImgError] = useState(false);
    
    if (isLoading) {
        return <Skeleton className="size-6 rounded-full" />;
    }

    if (!avatar || imgError) {
        return <Avatar />;
    }

    return (
        <div className="relative size-6 shrink-0">
            {!imgLoaded && (
                <Skeleton className="absolute inset-0 rounded-full"/>
            )}
            <Image
                src={avatar}
                alt="avatar"
                width={24}
                height={24}
                priority
                onLoad={() => setImgLoaded(true)}
                onError={() => setImgError(true)}
                className={`rounded-full select-none transition-opacity duration-200 ${
                imgLoaded ? "opacity-100" : "opacity-0"
                }`}
            />
        </div>
    )
}