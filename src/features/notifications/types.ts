export interface Notification {
    id: string;
    userId: string;
    title: string;
    body: string;
    type: string;
    relatedRequestId: string | null;
    isRead: boolean;
    createdAt: string;
}

export interface NotificationsMeta {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    unreadOnly?: boolean;
}

export interface NotificationListParams {
    page?: number;
    limit?: number;
    unreadOnly?: boolean;
}
