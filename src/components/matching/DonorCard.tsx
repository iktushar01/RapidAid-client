"use client";

import { Loader2, MapPin, Trophy } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { MatchedDonor, MatchRequestContext } from "@/features/matching/types";
import {
    compatibilityBadgeClass,
    formatDonorBloodGroup,
    getCompatibilityLabel,
    getCompatibilityLevel,
    getScoreTier,
    scoreTierBgClass,
    scoreTierClass,
} from "@/features/matching/utils";
import { cn } from "@/lib/utils";

interface DonorCardProps {
    donor: MatchedDonor;
    request: MatchRequestContext;
    rank: number;
    topScore: number;
    isBestMatch: boolean;
    canRespond: boolean;
    hasResponded: boolean;
    isCurrentUser: boolean;
    isResponding: boolean;
    onRespond: () => void;
}

export function DonorCard({
    donor,
    request,
    rank,
    topScore,
    isBestMatch,
    canRespond,
    hasResponded,
    isCurrentUser,
    isResponding,
    onRespond,
}: DonorCardProps) {
    const compatibility = getCompatibilityLevel(request, donor.bloodGroup);
    const scoreTier = getScoreTier(donor.score, topScore);
    const showRespond = canRespond && isCurrentUser;
    const respondDisabled = hasResponded || isResponding;

    const handleRespond = () => {
        onRespond();
    };

    return (
        <article
            className={cn(
                "relative overflow-hidden rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md",
                isBestMatch
                    ? "border-amber-400/50 bg-gradient-to-br from-amber-500/5 via-background to-background shadow-amber-500/10"
                    : "border-border bg-card",
            )}
        >
            {isBestMatch ? (
                <div className="absolute right-4 top-4">
                    <Badge className="gap-1 border-amber-300 bg-amber-100 text-amber-900 dark:border-amber-700 dark:bg-amber-950 dark:text-amber-200">
                        <Trophy className="size-3" />
                        Best Match
                    </Badge>
                </div>
            ) : null}

            <div className="flex flex-col gap-4 sm:flex-row sm:items-stretch sm:justify-between">
                <div className="min-w-0 flex-1 space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-sm font-bold">
                            #{rank}
                        </span>
                        <h3 className="text-lg font-semibold">{donor.name}</h3>
                        <Badge
                            className={cn(
                                "border",
                                donor.isAvailable !== false
                                    ? "bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950 dark:text-emerald-200"
                                    : "bg-slate-100 text-slate-600 border-slate-200",
                            )}
                        >
                            {donor.isAvailable !== false ? "Available" : "Unavailable"}
                        </Badge>
                    </div>

                    <div className="flex flex-wrap gap-2 text-sm">
                        <Badge variant="outline">
                            Blood: {formatDonorBloodGroup(donor.bloodGroup)}
                        </Badge>
                        <Badge
                            className={cn(
                                "border",
                                compatibilityBadgeClass[compatibility],
                            )}
                        >
                            {getCompatibilityLabel(compatibility)}
                        </Badge>
                        {donor.distanceKm != null ? (
                            <span className="inline-flex items-center gap-1 text-muted-foreground">
                                <MapPin className="size-3.5" />
                                {donor.distanceKm.toFixed(1)} km away
                            </span>
                        ) : null}
                    </div>
                </div>

                <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center lg:flex-col lg:items-stretch">
                    <div
                        className={cn(
                            "rounded-xl border px-5 py-3 text-center",
                            scoreTierBgClass[scoreTier],
                        )}
                    >
                        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                            Match Score
                        </p>
                        <p
                            className={cn(
                                "text-4xl font-bold tabular-nums",
                                scoreTierClass[scoreTier],
                            )}
                        >
                            {donor.score}
                        </p>
                    </div>

                    {showRespond ? (
                        <Button
                            onClick={handleRespond}
                            disabled={respondDisabled}
                            className="w-full min-w-0 sm:min-w-[180px] bg-red-600 hover:bg-red-500"
                        >
                            {isResponding ? (
                                <>
                                    <Loader2 className="size-4 animate-spin" />
                                    Sending...
                                </>
                            ) : hasResponded ? (
                                "Already Responded"
                            ) : (
                                "Respond to Request"
                            )}
                        </Button>
                    ) : null}
                </div>
            </div>
        </article>
    );
}
