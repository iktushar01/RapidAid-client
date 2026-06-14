import { apiGet, apiPatch } from "@/lib/axios";
import type { Notification, NotificationListParams } from "./types";

export async function fetchNotifications(params?: NotificationListParams) {
    const query: Record<string, string> = {};
    if (params?.page) query.page = String(params.page);
    if (params?.limit) query.limit = String(params.limit);
    if (params?.unreadOnly) query.unreadOnly = "true";

    const res = await apiGet<Notification[]>("/notifications", query);
    return {
        data: res.data,
        meta: res.meta,
    };
}

export async function markNotificationRead(id: string) {
    const res = await apiPatch<Notification>(`/notifications/${id}/read`);
    return res.data;
}

export async function markAllNotificationsRead() {
    const res = await apiPatch<{ updated: number }>("/notifications/read-all");
    return res.data;
}
