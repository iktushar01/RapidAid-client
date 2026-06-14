"use client";

import { formatDate } from "@/features/requests/utils";
import type { RequestMessage } from "@/features/messages/types";
import { cn } from "@/lib/utils";

interface MessageBubbleProps {
    message: RequestMessage;
    currentUserId: string;
    requesterId: string;
}

export function MessageBubble({
    message,
    currentUserId,
    requesterId,
}: MessageBubbleProps) {
    const isOwn = message.senderId === currentUserId;
    const isRequester = message.senderId === requesterId;

    return (
        <div
            className={cn(
                "flex w-full",
                isOwn ? "justify-end" : "justify-start",
            )}
        >
            <div
                className={cn(
                    "max-w-[85%] rounded-2xl px-4 py-2.5 text-sm shadow-sm sm:max-w-[70%]",
                    isOwn
                        ? "rounded-br-md bg-red-600 text-white"
                        : "rounded-bl-md border bg-card text-foreground",
                )}
            >
                {!isOwn && message.sender?.name ? (
                    <p className="mb-1 text-[10px] font-semibold uppercase tracking-wide opacity-70">
                        {message.sender.name}
                        {isRequester ? " · Requester" : " · Donor"}
                    </p>
                ) : null}
                <p className="whitespace-pre-wrap break-words">{message.content}</p>
                <p
                    className={cn(
                        "mt-1.5 text-[10px]",
                        isOwn ? "text-white/70" : "text-muted-foreground",
                    )}
                >
                    {formatDate(message.createdAt)}
                </p>
            </div>
        </div>
    );
}
