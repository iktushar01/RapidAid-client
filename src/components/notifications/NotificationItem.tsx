"use client";

import Link from "next/link";
import { Bell, Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Notification } from "@/features/notifications/types";
import { formatDate } from "@/features/requests/utils";
import { cn } from "@/lib/utils";

const TYPE_STYLES: Record<string, string> = {
    REQUEST_MATCH: "border-blue-500/30 bg-blue-500/10 text-blue-700 dark:text-blue-300",
    RESPONSE: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
    ALERT: "border-amber-500/30 bg-amber-500/10 text-amber-800 dark:text-amber-200",
    SYSTEM: "border-slate-500/30 bg-slate-500/10 text-slate-700 dark:text-slate-300",
};

interface NotificationItemProps {
    notification: Notification;
    onMarkRead: (id: string) => void;
    isMarking?: boolean;
}

export function NotificationItem({
    notification,
    onMarkRead,
    isMarking = false,
}: NotificationItemProps) {
    const typeStyle =
        TYPE_STYLES[notification.type] ??
        "border-border bg-muted/40 text-muted-foreground";

    return (
        <article
            className={cn(
                "rounded-xl border p-4 transition-colors",
                !notification.isRead &&
                    "border-amber-500/30 bg-amber-500/5 shadow-[0_0_0_1px_rgba(245,158,11,0.15)]",
                notification.isRead && "border-border bg-card",
            )}
        >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0 flex-1 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                        <Badge className={cn("border text-[10px] font-semibold", typeStyle)}>
                            {notification.type}
                        </Badge>
                        {!notification.isRead ? (
                            <span className="inline-flex items-center gap-1 text-[10px] font-medium uppercase tracking-wide text-amber-600">
                                <span className="size-1.5 rounded-full bg-amber-500" />
                                Unread
                            </span>
                        ) : null}
                    </div>

                    <h3 className="text-sm font-semibold leading-snug">
                        {notification.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">{notification.body}</p>

                    <p className="text-xs text-muted-foreground">
                        {formatDate(notification.createdAt)}
                    </p>

                    {notification.relatedRequestId ? (
                        <Link
                            href={`/requests/${notification.relatedRequestId}`}
                            className="inline-block text-xs font-medium text-primary hover:underline"
                        >
                            View related request →
                        </Link>
                    ) : null}
                </div>

                {!notification.isRead ? (
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="shrink-0 gap-1.5 text-xs"
                        onClick={() => onMarkRead(notification.id)}
                        disabled={isMarking}
                    >
                        <Check className="size-3.5" />
                        Mark read
                    </Button>
                ) : null}
            </div>
        </article>
    );
}

export function NotificationsEmptyState() {
    return (
        <div className="rounded-2xl border border-dashed p-12 text-center">
            <Bell className="mx-auto size-12 text-muted-foreground/40" />
            <h3 className="mt-4 text-lg font-semibold">No notifications yet</h3>
            <p className="mt-2 text-sm text-muted-foreground">
                When donors respond, matches are found, or system alerts are sent,
                they&apos;ll appear here.
            </p>
        </div>
    );
}
