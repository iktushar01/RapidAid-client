import { MapPin, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { MatchRequestContext } from "@/features/matching/types";
import {
    typeBadgeClass,
    urgencyBadgeClass,
} from "@/features/requests/utils";
import { cn } from "@/lib/utils";

interface MatchHeaderProps {
    request: MatchRequestContext;
    donorCount: number;
}

export function MatchHeader({ request, donorCount }: MatchHeaderProps) {
    return (
        <section className="overflow-hidden rounded-2xl border border-red-500/20 bg-gradient-to-br from-red-950/40 via-background to-background p-6 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-3">
                    <div className="flex flex-wrap gap-2">
                        <Badge className={cn("border", typeBadgeClass[request.type])}>
                            {request.type}
                        </Badge>
                        <Badge className={cn("border", urgencyBadgeClass[request.urgency])}>
                            {request.urgency}
                        </Badge>
                    </div>

                    <div>
                        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                            Matched Donors
                        </h1>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Ranked by compatibility, proximity, and availability
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <span className="inline-flex items-center gap-1.5">
                            <MapPin className="size-4 text-red-500" />
                            {request.location}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                            <Users className="size-4 text-red-500" />
                            {donorCount} matched donor{donorCount === 1 ? "" : "s"}
                        </span>
                    </div>
                </div>

                <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-5 py-4 text-center">
                    <p className="text-3xl font-bold text-red-500">{donorCount}</p>
                    <p className="text-xs font-medium uppercase tracking-wider text-red-400/80">
                        Total Matches
                    </p>
                </div>
            </div>
        </section>
    );
}
