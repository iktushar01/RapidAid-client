"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { POLLING } from "@/lib/polling";
import { fetchNotifications, markAllNotificationsRead, markNotificationRead } from "./api";
import type { NotificationListParams } from "./types";

export const notificationKeys = {
    all: ["notifications"] as const,
    list: (params?: NotificationListParams) =>
        [...notificationKeys.all, "list", params] as const,
};

export function useNotifications(
    params?: NotificationListParams,
    options?: { enabled?: boolean },
) {
    return useQuery({
        queryKey: notificationKeys.list(params),
        queryFn: () => fetchNotifications(params),
        enabled: options?.enabled ?? true,
        refetchInterval: POLLING.NOTIFICATIONS,
        refetchIntervalInBackground: false,
    });
}

export function useMarkNotificationRead() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: string) => markNotificationRead(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: notificationKeys.all });
        },
    });
}

export function useMarkAllNotificationsRead() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: () => markAllNotificationsRead(),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: notificationKeys.all });
        },
    });
}

export function useUnreadNotificationCount(options?: { enabled?: boolean }) {
    const query = useNotifications({ limit: 50 }, options);

    const unreadCount = (query.data?.data ?? []).filter((n) => !n.isRead).length;

    return {
        ...query,
        unreadCount,
    };
}
