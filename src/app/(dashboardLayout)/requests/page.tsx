"use client";

import { useState } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { LastUpdatedBar } from "@/components/shared/LastUpdatedBar";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";
import { useRequests } from "@/features/requests/hooks";
import type { RequestFilters } from "@/features/requests/types";
import { RequestCard } from "./components/RequestCard";
import { RequestFiltersBar } from "./components/RequestFilters";

export default function RequestsFeedPage() {
    const [filters, setFilters] = useState<RequestFilters>({
        type: "",
        urgency: "",
        location: "",
    });

    const {
        data: requests,
        isLoading,
        isError,
        error,
        dataUpdatedAt,
        isFetching,
        refetch,
    } = useRequests(filters);

    return (
        <div className="space-y-6 p-4 md:p-6">
            <PageHeader
                title="Emergency Requests"
                description="Active blood, accident, and help requests — critical first."
                actionHref="/requests/create"
                actionLabel="Create Request"
            />

            <LastUpdatedBar
                updatedAt={dataUpdatedAt}
                isFetching={isFetching}
                onRefresh={() => void refetch()}
            />

            <RequestFiltersBar filters={filters} onChange={setFilters} />

            {isError ? (
                <Alert variant="destructive">
                    <AlertDescription>
                        {error instanceof Error ? error.message : "Failed to load requests"}
                    </AlertDescription>
                </Alert>
            ) : null}

            {isLoading ? (
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {Array.from({ length: 6 }).map((_, i) => (
                        <Skeleton key={i} className="h-48 w-full rounded-xl" />
                    ))}
                </div>
            ) : null}

            {!isLoading && requests?.length === 0 ? (
                <div className="rounded-xl border border-dashed p-10 text-center text-sm text-muted-foreground">
                    No active requests found. Create one to get started.
                </div>
            ) : null}

            {!isLoading && requests && requests.length > 0 ? (
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {requests.map((request) => (
                        <RequestCard key={request.id} request={request} />
                    ))}
                </div>
            ) : null}
        </div>
    );
}
