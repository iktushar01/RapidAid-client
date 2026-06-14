"use client";

import { toast } from "sonner";
import { CheckCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { LastUpdatedBar } from "@/components/shared/LastUpdatedBar";
import { QueryErrorRetry } from "@/components/shared/QueryErrorRetry";
import {
    NotificationItem,
    NotificationsEmptyState,
} from "@/components/notifications/NotificationItem";
import {
    useMarkAllNotificationsRead,
    useMarkNotificationRead,
    useNotifications,
} from "@/features/notifications/hooks";

function NotificationSkeleton() {
    return (
        <div className="space-y-3 rounded-xl border p-4">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-5 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-3 w-28" />
        </div>
    );
}

export function NotificationsPanel() {
    const {
        data,
        isLoading,
        isError,
        error,
        refetch,
        dataUpdatedAt,
        isFetching,
    } = useNotifications({ limit: 50 });

    const markRead = useMarkNotificationRead();
    const markAllRead = useMarkAllNotificationsRead();

    const notifications = data?.data ?? [];
    const unreadCount = notifications.filter((n) => !n.isRead).length;

    const handleMarkRead = async (id: string) => {
        try {
            await markRead.mutateAsync(id);
        } catch (err) {
            toast.error(
                err instanceof Error ? err.message : "Failed to mark as read",
            );
        }
    };

    const handleMarkAllRead = async () => {
        try {
            await markAllRead.mutateAsync();
            toast.success("All notifications marked as read");
        } catch (err) {
            toast.error(
                err instanceof Error ? err.message : "Failed to mark all as read",
            );
        }
    };

    return (
        <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-muted-foreground">
                    {unreadCount > 0
                        ? `${unreadCount} unread notification${unreadCount === 1 ? "" : "s"}`
                        : "You're all caught up"}
                </p>

                {unreadCount > 0 ? (
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="gap-1.5 text-xs"
                        onClick={() => void handleMarkAllRead()}
                        disabled={markAllRead.isPending}
                    >
                        <CheckCheck className="size-3.5" />
                        Mark all as read
                    </Button>
                ) : null}
            </div>

            <LastUpdatedBar
                updatedAt={dataUpdatedAt}
                isFetching={isFetching}
                onRefresh={() => void refetch()}
            />

            {isLoading ? (
                <div className="space-y-3">
                    {Array.from({ length: 5 }).map((_, i) => (
                        <NotificationSkeleton key={i} />
                    ))}
                </div>
            ) : null}

            {isError ? (
                <QueryErrorRetry
                    message={
                        error instanceof Error
                            ? error.message
                            : "Failed to load notifications"
                    }
                    onRetry={() => void refetch()}
                    isRetrying={isFetching}
                />
            ) : null}

            {!isLoading && !isError && notifications.length === 0 ? (
                <NotificationsEmptyState />
            ) : null}

            {!isLoading && !isError && notifications.length > 0 ? (
                <div className="space-y-3">
                    {notifications.map((notification) => (
                        <NotificationItem
                            key={notification.id}
                            notification={notification}
                            onMarkRead={(id) => void handleMarkRead(id)}
                            isMarking={markRead.isPending}
                        />
                    ))}
                </div>
            ) : null}
        </div>
    );
}
