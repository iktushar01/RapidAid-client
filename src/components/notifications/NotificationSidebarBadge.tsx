"use client";

import { SidebarMenuBadge } from "@/components/ui/sidebar";
import { useUnreadNotificationCount } from "@/features/notifications/hooks";

export function NotificationSidebarBadge() {
    const { unreadCount } = useUnreadNotificationCount();

    if (!unreadCount) return null;

    return (
        <SidebarMenuBadge className="bg-red-600 text-white">
            {unreadCount > 99 ? "99+" : unreadCount}
        </SidebarMenuBadge>
    );
}
