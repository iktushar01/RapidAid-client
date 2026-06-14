"use client";

import Link from "next/link";
import { use, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { getCookie } from "cookies-next";
import { ArrowLeft } from "lucide-react";
import { getCurrentUserAction } from "@/actions/_getCurrentUserAction";
import { PageHeader } from "@/components/shared/page-header";
import { ChatPanel } from "@/components/chat/ChatPanel";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { QueryErrorRetry } from "@/components/shared/QueryErrorRetry";
import { useRequest } from "@/features/requests/hooks";
import type { UserFromCookie } from "@/types/auth.types";

interface ChatPageProps {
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

export default function RequestChatPage({ params }: ChatPageProps) {
    const { id } = use(params);
    const cookieUser = useMemo(() => readUserFromCookie(), []);

    const { data: profileData } = useQuery({
        queryKey: ["currentUser"],
        queryFn: getCurrentUserAction,
        enabled: !cookieUser?.id,
        staleTime: 60_000,
    });

    const currentUserId =
        cookieUser?.id ??
        (profileData?.success ? profileData.data?.id : undefined);

    const { data: request, isLoading, isError, error, refetch } = useRequest(id);

    return (
        <div className="space-y-6 p-4 md:p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <PageHeader
                    title="Request Chat"
                    description="Coordinate with requester and donors — messages sync every 8 seconds."
                />
                <Button asChild variant="outline" size="sm" className="gap-2">
                    <Link href={`/requests/${id}`}>
                        <ArrowLeft className="size-4" />
                        Back to Request
                    </Link>
                </Button>
            </div>

            {isLoading ? (
                <Skeleton className="h-[60vh] w-full rounded-xl" />
            ) : null}

            {isError ? (
                <QueryErrorRetry
                    message={
                        error instanceof Error
                            ? error.message
                            : "Failed to load request"
                    }
                    onRetry={() => void refetch()}
                />
            ) : null}

            {request && currentUserId ? (
                <ChatPanel request={request} currentUserId={currentUserId} />
            ) : null}

            {request && !currentUserId ? (
                <QueryErrorRetry
                    title="Session required"
                    message="Sign in again to use request chat."
                />
            ) : null}
        </div>
    );
}
