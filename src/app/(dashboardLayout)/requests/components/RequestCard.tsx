"use client";

import Link from "next/link";
import { MapPin, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import type { EmergencyRequest } from "@/features/requests/types";
import {
    formatDate,
    statusBadgeClass,
    truncate,
    typeBadgeClass,
    urgencyBadgeClass,
} from "@/features/requests/utils";
import { cn } from "@/lib/utils";

interface RequestCardProps {
    request: EmergencyRequest;
}

export function RequestCard({ request }: RequestCardProps) {
    return (
        <Card className="border border-border/60 shadow-sm transition hover:shadow-md">
            <CardHeader className="flex flex-row items-start justify-between gap-3 space-y-0">
                <div className="flex flex-wrap gap-2">
                    <Badge className={cn("border", typeBadgeClass[request.type])}>
                        {request.type}
                    </Badge>
                    <Badge className={cn("border", urgencyBadgeClass[request.urgency])}>
                        {request.urgency}
                    </Badge>
                    <Badge className={cn("border", statusBadgeClass[request.status])}>
                        {request.status}
                    </Badge>
                </div>
                <span className="text-xs text-muted-foreground whitespace-nowrap">
                    {formatDate(request.createdAt)}
                </span>
            </CardHeader>
            <CardContent className="space-y-3">
                <CardTitle className="text-base font-medium leading-snug">
                    {truncate(request.description, 100)}
                </CardTitle>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="size-4 shrink-0" />
                    <span>{request.location}</span>
                </div>
                {request._count ? (
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Users className="size-3.5" />
                        <span>{request._count.responses} response(s)</span>
                    </div>
                ) : null}
            </CardContent>
            <CardFooter>
                <Button asChild variant="outline" className="w-full sm:w-auto">
                    <Link href={`/requests/${request.id}`}>View Details</Link>
                </Button>
            </CardFooter>
        </Card>
    );
}
