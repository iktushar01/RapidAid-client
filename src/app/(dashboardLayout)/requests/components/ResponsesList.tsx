"use client";

import { Badge } from "@/components/ui/badge";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import type { RequestResponse } from "@/features/requests/types";
import { formatDate } from "@/features/requests/utils";

interface ResponsesListProps {
    responses: RequestResponse[];
}

const statusColor: Record<string, string> = {
    PENDING: "bg-yellow-100 text-yellow-900",
    ACCEPTED: "bg-emerald-100 text-emerald-900",
    DECLINED: "bg-gray-100 text-gray-700",
};

export function ResponsesList({ responses }: ResponsesListProps) {
    if (!responses.length) {
        return (
            <p className="text-sm text-muted-foreground">
                No donor responses yet.
            </p>
        );
    }

    return (
        <div className="space-y-3">
            {responses.map((response) => (
                <Card key={response.id} size="sm">
                    <CardHeader className="flex flex-row items-center justify-between gap-2">
                        <CardTitle className="text-sm font-medium">
                            {response.donor?.name ?? "Unknown donor"}
                        </CardTitle>
                        <Badge className={statusColor[response.status] ?? ""}>
                            {response.status}
                        </Badge>
                    </CardHeader>
                    <CardContent className="space-y-1 text-sm text-muted-foreground">
                        {response.note ? <p>{response.note}</p> : null}
                        <p className="text-xs">{formatDate(response.createdAt)}</p>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
