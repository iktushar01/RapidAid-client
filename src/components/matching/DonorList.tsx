"use client";

import { AlertCircle, RefreshCw, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import type { MatchedDonor, MatchRequestContext } from "@/features/matching/types";
import { sortDonorsByScore } from "@/features/matching/utils";
import { DonorCard } from "./DonorCard";

interface DonorListProps {
    request: MatchRequestContext;
    donors?: MatchedDonor[];
    isLoading: boolean;
    isError: boolean;
    errorMessage?: string;
    onRetry: () => void;
    currentUserId?: string | null;
    currentUserRole?: string | null;
    canRespond: boolean;
    hasResponded: boolean;
    isResponding: boolean;
    onRespond: () => void;
}

function DonorCardSkeleton() {
    return (
        <div className="rounded-2xl border p-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="space-y-3">
                    <Skeleton className="h-6 w-48" />
                    <Skeleton className="h-4 w-64" />
                </div>
                <Skeleton className="h-20 w-28 rounded-xl" />
            </div>
        </div>
    );
}

export function DonorList({
    request,
    donors,
    isLoading,
    isError,
    errorMessage,
    onRetry,
    currentUserId,
    canRespond,
    hasResponded,
    isResponding,
    onRespond,
}: DonorListProps) {
    if (isLoading) {
        return (
            <div className="space-y-4">
                {Array.from({ length: 4 }).map((_, index) => (
                    <DonorCardSkeleton key={index} />
                ))}
            </div>
        );
    }

    if (isError) {
        return (
            <div className="rounded-2xl border border-destructive/30 bg-destructive/5 p-8 text-center">
                <AlertCircle className="mx-auto size-10 text-destructive" />
                <h3 className="mt-4 text-lg font-semibold">Failed to load matches</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                    {errorMessage ?? "Something went wrong while fetching donor matches."}
                </p>
                <Button onClick={onRetry} variant="outline" className="mt-6 gap-2">
                    <RefreshCw className="size-4" />
                    Try Again
                </Button>
            </div>
        );
    }

    const rankedDonors = sortDonorsByScore(donors ?? []);
    const topScore = rankedDonors[0]?.score ?? 0;

    if (!rankedDonors.length) {
        return (
            <div className="rounded-2xl border border-dashed p-12 text-center">
                <Users className="mx-auto size-12 text-muted-foreground/50" />
                <h3 className="mt-4 text-lg font-semibold">No matching donors found yet</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                    We&apos;re still scanning the network. Check back shortly as more donors
                    become available nearby.
                </p>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            {rankedDonors.map((donor, index) => (
                <DonorCard
                    key={donor.donorId}
                    donor={donor}
                    request={request}
                    rank={index + 1}
                    topScore={topScore}
                    isBestMatch={index === 0}
                    canRespond={canRespond}
                    hasResponded={hasResponded}
                    isCurrentUser={donor.donorId === currentUserId}
                    isResponding={isResponding}
                    onRespond={onRespond}
                />
            ))}
        </div>
    );
}
