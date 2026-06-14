"use client";

import Link from "next/link";
import { MapPin, Clock, MessageSquare } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { EmergencyRequest } from "@/features/requests/types";
import {
    formatBloodGroup,
    formatDate,
    statusBadgeClass,
    typeBadgeClass,
    urgencyBadgeClass,
} from "@/features/requests/utils";
import { cn } from "@/lib/utils";
import { ResponsesList } from "./ResponsesList";

interface RequestDetailsViewProps {
    request: EmergencyRequest;
}

export function RequestDetailsView({ request }: RequestDetailsViewProps) {
    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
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
                    <CardTitle className="mt-3 text-xl">{request.type} Emergency</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p className="text-sm leading-relaxed">{request.description}</p>
                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <span className="inline-flex items-center gap-1.5">
                            <MapPin className="size-4" />
                            {request.location}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                            <Clock className="size-4" />
                            {formatDate(request.createdAt)}
                        </span>
                    </div>
                    {request.bloodGroupNeeded ? (
                        <p className="text-sm">
                            <span className="font-medium">Blood needed:</span>{" "}
                            {formatBloodGroup(request.bloodGroupNeeded)}
                        </p>
                    ) : null}
                </CardContent>
            </Card>

            {request.user ? (
                <Card>
                    <CardHeader>
                        <CardTitle>Requester</CardTitle>
                    </CardHeader>
                    <CardContent className="grid gap-2 text-sm sm:grid-cols-2">
                        <p><span className="font-medium">Name:</span> {request.user.name}</p>
                        <p><span className="font-medium">Email:</span> {request.user.email}</p>
                        <p><span className="font-medium">Blood group:</span> {formatBloodGroup(request.user.bloodGroup)}</p>
                        <p><span className="font-medium">Role:</span> {request.user.role}</p>
                    </CardContent>
                </Card>
            ) : null}

            <Card>
                <CardHeader>
                    <CardTitle>Responses</CardTitle>
                </CardHeader>
                <CardContent>
                    <ResponsesList responses={request.responses ?? []} />
                </CardContent>
            </Card>

            <Card>
                <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <CardTitle>Coordination</CardTitle>
                    <Button asChild variant="outline" className="gap-2">
                        <Link href={`/requests/${request.id}/chat`}>
                            <MessageSquare className="size-4" />
                            Open Chat
                        </Link>
                    </Button>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground">
                        Message requester and donors in real time while the request is active.
                    </p>
                </CardContent>
            </Card>

            <Card>
                <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <CardTitle>Donor Matching</CardTitle>
                    <Button asChild>
                        <Link href={`/requests/${request.id}/match`}>
                            View Best Donors
                        </Link>
                    </Button>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground">
                        See ranked donors by compatibility score, distance, and
                        availability — then respond if you can help.
                    </p>
                </CardContent>
            </Card>
        </div>
    );
}
