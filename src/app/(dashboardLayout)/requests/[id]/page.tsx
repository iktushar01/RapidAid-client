"use client";

import Link from "next/link";
import { use } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { LastUpdatedBar } from "@/components/shared/LastUpdatedBar";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useRequest } from "@/features/requests/hooks";
import { RequestDetailsView } from "../components/RequestDetailsView";

interface RequestDetailsPageProps {
    params: Promise<{ id: string }>;
}

export default function RequestDetailsPage({ params }: RequestDetailsPageProps) {
    const { id } = use(params);
    const {
        data: request,
        isLoading,
        isError,
        error,
        dataUpdatedAt,
        isFetching,
        refetch,
    } = useRequest(id);

    return (
        <div className="space-y-6 p-4 md:p-6">
            <div className="flex items-center justify-between gap-4">
                <PageHeader
                    title="Request Details"
                    description="Full emergency info, responses, and donor matching."
                />
                <Button asChild variant="outline" size="sm">
                    <Link href="/requests">Back to Feed</Link>
                </Button>
            </div>

            <LastUpdatedBar
                updatedAt={dataUpdatedAt}
                isFetching={isFetching}
                onRefresh={() => void refetch()}
            />

            {isLoading ? (
                <div className="space-y-4">
                    <Skeleton className="h-40 w-full rounded-xl" />
                    <Skeleton className="h-32 w-full rounded-xl" />
                    <Skeleton className="h-48 w-full rounded-xl" />
                </div>
            ) : null}

            {isError ? (
                <Alert variant="destructive">
                    <AlertDescription>
                        {error instanceof Error ? error.message : "Failed to load request"}
                    </AlertDescription>
                </Alert>
            ) : null}

            {request ? <RequestDetailsView request={request} /> : null}
        </div>
    );
}
