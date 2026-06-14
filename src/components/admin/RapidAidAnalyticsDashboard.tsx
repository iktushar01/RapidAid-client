"use client";

import { useQuery } from "@tanstack/react-query";
import {
    Activity,
    Clock,
    Droplets,
    Heart,
    Loader2,
    Siren,
    Users,
} from "lucide-react";
import { apiGet } from "@/lib/axios";
import { LastUpdatedBar } from "@/components/shared/LastUpdatedBar";
import { QueryErrorRetry } from "@/components/shared/QueryErrorRetry";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { formatBloodGroup } from "@/features/requests/utils";
import { POLLING } from "@/lib/polling";

interface AnalyticsData {
    totalUsers: number;
    totalDonors: number;
    totalRequests: number;
    activeRequests: number;
    resolvedRequests: number;
    criticalRequests: number;
    avgResponseTimeMinutes: number | null;
    topBloodGroupsRequested: Array<{
        bloodGroup: string | null;
        count: number;
    }>;
}

async function fetchAnalytics() {
    const res = await apiGet<AnalyticsData>("/admin/analytics");
    return res.data;
}

const STAT_CARDS = [
    { key: "totalUsers", label: "Total Users", icon: Users, color: "text-blue-600" },
    { key: "totalDonors", label: "Total Donors", icon: Heart, color: "text-rose-600" },
    { key: "totalRequests", label: "Total Requests", icon: Siren, color: "text-orange-600" },
    { key: "activeRequests", label: "Active Requests", icon: Activity, color: "text-amber-600" },
    { key: "resolvedRequests", label: "Resolved", icon: Activity, color: "text-emerald-600" },
    { key: "criticalRequests", label: "Critical", icon: Siren, color: "text-red-600" },
] as const;

export default function RapidAidAnalyticsDashboard() {
    const {
        data,
        isLoading,
        isError,
        error,
        refetch,
        dataUpdatedAt,
        isFetching,
    } = useQuery({
        queryKey: ["admin", "analytics"],
        queryFn: fetchAnalytics,
        refetchInterval: POLLING.REQUESTS_LIST,
        refetchIntervalInBackground: false,
    });

    const maxBloodCount = Math.max(
        ...(data?.topBloodGroupsRequested.map((b) => b.count) ?? [1]),
        1,
    );

    return (
        <div className="space-y-6 p-4 md:p-6">
            <PageHeader
                title="Admin Dashboard"
                description="System-wide emergency response analytics and operational overview."
            />

            <LastUpdatedBar
                updatedAt={dataUpdatedAt}
                isFetching={isFetching}
                onRefresh={() => void refetch()}
            />

            {isLoading ? (
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {Array.from({ length: 6 }).map((_, i) => (
                        <Skeleton key={i} className="h-28 rounded-xl" />
                    ))}
                </div>
            ) : null}

            {isError ? (
                <QueryErrorRetry
                    message={
                        error instanceof Error
                            ? error.message
                            : "Failed to load analytics"
                    }
                    onRetry={() => void refetch()}
                    isRetrying={isFetching}
                />
            ) : null}

            {data ? (
                <>
                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                        {STAT_CARDS.map(({ key, label, icon: Icon, color }) => (
                            <Card key={key}>
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-sm font-medium text-muted-foreground">
                                        {label}
                                    </CardTitle>
                                    <Icon className={`size-4 ${color}`} />
                                </CardHeader>
                                <CardContent>
                                    <p className="text-3xl font-bold tabular-nums">
                                        {data[key]}
                                    </p>
                                </CardContent>
                            </Card>
                        ))}

                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium text-muted-foreground">
                                    Avg Response Time
                                </CardTitle>
                                <Clock className="size-4 text-violet-600" />
                            </CardHeader>
                            <CardContent>
                                <p className="text-3xl font-bold tabular-nums">
                                    {data.avgResponseTimeMinutes !== null
                                        ? `${data.avgResponseTimeMinutes}m`
                                        : "—"}
                                </p>
                                <p className="mt-1 text-xs text-muted-foreground">
                                    Request created → response accepted
                                </p>
                            </CardContent>
                        </Card>
                    </div>

                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-base">
                                <Droplets className="size-4 text-rose-600" />
                                Top Blood Groups Requested
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {data.topBloodGroupsRequested.length === 0 ? (
                                <p className="text-sm text-muted-foreground">
                                    No blood group data yet.
                                </p>
                            ) : (
                                data.topBloodGroupsRequested.map((item) => (
                                    <div key={item.bloodGroup ?? "unknown"} className="space-y-1.5">
                                        <div className="flex items-center justify-between text-sm">
                                            <span className="font-medium">
                                                {formatBloodGroup(item.bloodGroup)}
                                            </span>
                                            <span className="text-muted-foreground">
                                                {item.count}
                                            </span>
                                        </div>
                                        <div className="h-2 overflow-hidden rounded-full bg-muted">
                                            <div
                                                className="h-full rounded-full bg-rose-500 transition-all"
                                                style={{
                                                    width: `${(item.count / maxBloodCount) * 100}%`,
                                                }}
                                            />
                                        </div>
                                    </div>
                                ))
                            )}
                        </CardContent>
                    </Card>
                </>
            ) : null}

            {isFetching && !isLoading ? (
                <p className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Loader2 className="size-3 animate-spin" />
                    Syncing analytics…
                </p>
            ) : null}
        </div>
    );
}
