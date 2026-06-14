"use client";

import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatLastUpdated } from "@/lib/polling";
import { cn } from "@/lib/utils";

interface LastUpdatedBarProps {
    updatedAt?: number;
    isFetching?: boolean;
    onRefresh?: () => void;
    label?: string;
    className?: string;
}

export function LastUpdatedBar({
    updatedAt,
    isFetching = false,
    onRefresh,
    label = "Last updated",
    className,
}: LastUpdatedBarProps) {
    return (
        <div
            className={cn(
                "flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border/60 bg-muted/30 px-3 py-2 text-xs text-muted-foreground",
                className,
            )}
        >
            <span>
                {label}:{" "}
                <span className="font-medium text-foreground">
                    {formatLastUpdated(updatedAt)}
                </span>
                {isFetching ? (
                    <span className="ml-2 text-primary">Refreshing…</span>
                ) : null}
            </span>

            {onRefresh ? (
                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="h-7 gap-1.5 text-xs"
                    onClick={onRefresh}
                    disabled={isFetching}
                >
                    <RefreshCw
                        className={cn("size-3.5", isFetching && "animate-spin")}
                    />
                    Refresh
                </Button>
            ) : null}
        </div>
    );
}
