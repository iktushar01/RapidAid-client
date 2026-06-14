"use client";

import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface QueryErrorRetryProps {
    title?: string;
    message?: string;
    onRetry?: () => void;
    isRetrying?: boolean;
    className?: string;
}

export function QueryErrorRetry({
    title = "Something went wrong",
    message = "We couldn't load this data. Please try again.",
    onRetry,
    isRetrying = false,
    className,
}: QueryErrorRetryProps) {
    return (
        <div
            className={cn(
                "rounded-xl border border-destructive/30 bg-destructive/5 p-8 text-center",
                className,
            )}
        >
            <AlertCircle className="mx-auto size-10 text-destructive" />
            <h3 className="mt-4 text-lg font-semibold">{title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{message}</p>
            {onRetry ? (
                <Button
                    onClick={onRetry}
                    variant="outline"
                    className="mt-6 gap-2"
                    disabled={isRetrying}
                >
                    <RefreshCw
                        className={cn("size-4", isRetrying && "animate-spin")}
                    />
                    Try Again
                </Button>
            ) : null}
        </div>
    );
}
