"use client";

import Link from "next/link";
import { use, useMemo, useState } from "react";
import { toast } from "sonner";
import { getCookie } from "cookies-next";
import { ArrowLeft } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { LastUpdatedBar } from "@/components/shared/LastUpdatedBar";
import { DonorList } from "@/components/matching/DonorList";
import { MatchHeader } from "@/components/matching/MatchHeader";
import { MatchMapView } from "@/components/matching/MatchMapView";
import { MatchViewToggle, type MatchViewMode } from "@/components/matching/MatchViewToggle";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
    useMatchRequest,
    useMatchedDonors,
    useRespondToRequest,
} from "@/features/matching/hooks";
import {
    canDonorRespond,
    hasUserResponded,
    sortDonorsByScore,
} from "@/features/matching/utils";
import type { UserFromCookie } from "@/types/auth.types";

interface MatchPageProps {
    params: Promise<{ id: string }>;
}

function readUserFromCookie(): UserFromCookie | null {
    const raw = getCookie("user");
    if (!raw) return null;

    try {
        return JSON.parse(String(raw)) as UserFromCookie;
    } catch {
        return null;
    }
}

export default function MatchPage({ params }: MatchPageProps) {
    const { id } = use(params);
    const currentUser = useMemo(() => readUserFromCookie(), []);
    const [viewMode, setViewMode] = useState<MatchViewMode>("list");

    const {
        data: request,
        isLoading: requestLoading,
        isError: requestError,
    } = useMatchRequest(id);

    const {
        data: donors,
        isLoading: donorsLoading,
        isError: donorsError,
        error,
        refetch,
        dataUpdatedAt,
        isFetching: donorsFetching,
    } = useMatchedDonors(id);

    const respondMutation = useRespondToRequest(id);

    const rankedDonors = sortDonorsByScore(donors ?? []);
    const userInMatchList = rankedDonors.some(        (donor) => donor.donorId === currentUser?.id,
    );
    const rankedCount = rankedDonors.length;
    const userCanRespond = canDonorRespond(currentUser?.role);
    const userHasResponded = request
        ? hasUserResponded(request, currentUser?.id)
        : false;

    const handleRespond = async () => {
        try {
            await respondMutation.mutateAsync({
                requestId: id,
                note: "I can help immediately",
            });
            toast.success("Response sent — help is on the way!");
        } catch (err) {
            toast.error(
                err instanceof Error ? err.message : "Failed to send response",
            );
        }
    };

    if (requestLoading) {
        return (
            <div className="space-y-6 p-4 md:p-6">
                <Skeleton className="h-10 w-64" />
                <Skeleton className="h-40 w-full rounded-2xl" />
                <Skeleton className="h-32 w-full rounded-2xl" />
                <Skeleton className="h-32 w-full rounded-2xl" />
            </div>
        );
    }

    if (requestError || !request) {
        return (
            <div className="space-y-6 p-4 md:p-6">
                <PageHeader
                    title="Matched Donors"
                    description="Could not load this emergency request."
                />
                <Button asChild variant="outline">
                    <Link href="/requests">Back to Feed</Link>
                </Button>
            </div>
        );
    }

    return (
        <div className="space-y-6 p-4 md:p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <PageHeader
                    title="Donor Matching"
                    description="Intelligent ranking of nearby donors for this emergency."
                />
                <Button asChild variant="outline" size="sm" className="gap-2">
                    <Link href={`/requests/${id}`}>
                        <ArrowLeft className="size-4" />
                        Back to Request
                    </Link>
                </Button>
            </div>

            <MatchHeader request={request} donorCount={rankedCount} />

            <LastUpdatedBar
                updatedAt={dataUpdatedAt}
                isFetching={donorsFetching}
                onRefresh={() => void refetch()}
            />

            <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-muted-foreground">
                    {rankedCount} ranked donor{rankedCount === 1 ? "" : "s"}
                </p>
                <MatchViewToggle mode={viewMode} onChange={setViewMode} />
            </div>

            {viewMode === "map" ? (
                <MatchMapView
                    requestLocation={request.location}
                    donors={rankedDonors}
                />
            ) : null}

            {viewMode === "list" && userCanRespond && !userHasResponded ? (
                <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 px-4 py-3 text-sm text-emerald-800 dark:text-emerald-200">
                    You are listed below if you match this request. Use{" "}
                    <strong>Respond to Request</strong> on your card to offer help.
                </div>
            ) : null}

            {viewMode === "list" ? (
                <DonorList
                    request={request}
                    donors={donors}
                    isLoading={donorsLoading}
                    isError={donorsError}
                    errorMessage={error instanceof Error ? error.message : undefined}
                    onRetry={() => void refetch()}
                    currentUserId={currentUser?.id}
                    currentUserRole={currentUser?.role}
                    canRespond={userCanRespond}
                    hasResponded={userHasResponded}
                    isResponding={respondMutation.isPending}
                    onRespond={handleRespond}
                />
            ) : null}

            {viewMode === "list" && userCanRespond && !userHasResponded && !userInMatchList ? (
                <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed p-8 text-center">
                    <p className="text-sm text-muted-foreground">
                        You&apos;re not in the ranked list yet, but you can still offer help.
                    </p>
                    <Button
                        onClick={handleRespond}
                        disabled={respondMutation.isPending}
                        className="bg-red-600 hover:bg-red-500"
                    >
                        {respondMutation.isPending
                            ? "Sending..."
                            : "Respond to Request"}
                    </Button>
                </div>
            ) : null}
        </div>
    );
}
