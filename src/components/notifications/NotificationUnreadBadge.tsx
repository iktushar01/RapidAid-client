"use client";

import { cn } from "@/lib/utils";
import { useUnreadNotificationCount } from "@/features/notifications/hooks";

interface NotificationUnreadBadgeProps {
    className?: string;
}

export function NotificationUnreadBadge({ className }: NotificationUnreadBadgeProps) {
    const { unreadCount } = useUnreadNotificationCount();

    if (!unreadCount) return null;

    return (
        <span
            className={cn(
                "inline-flex min-w-5 items-center justify-center rounded-full bg-red-600 px-1.5 py-0.5 text-[10px] font-semibold text-white",
                className,
            )}
        >
            {unreadCount > 99 ? "99+" : unreadCount}
        </span>
    );
}
