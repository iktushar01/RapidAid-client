"use client";

import Link from "next/link";
import { Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NotificationUnreadBadge } from "./NotificationUnreadBadge";

export function NotificationHeaderLink() {
    return (
        <Button
            asChild
            variant="ghost"
            size="icon"
            className="relative size-9 shrink-0"
        >
            <Link href="/notifications" aria-label="Notifications">
                <Bell className="size-4" />
                <span className="absolute -right-0.5 -top-0.5">
                    <NotificationUnreadBadge />
                </span>
            </Link>
        </Button>
    );
}
