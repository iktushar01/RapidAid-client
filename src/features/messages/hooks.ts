"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { POLLING } from "@/lib/polling";
import { fetchMessages, sendMessage } from "./api";
import type { CreateMessagePayload } from "./types";

export const messageKeys = {
    all: ["messages"] as const,
    byRequest: (requestId: string) =>
        [...messageKeys.all, requestId] as const,
};

export function useMessages(
    requestId: string,
    options?: { enabled?: boolean },
) {
    return useQuery({
        queryKey: messageKeys.byRequest(requestId),
        queryFn: () => fetchMessages(requestId),
        enabled: Boolean(requestId) && (options?.enabled ?? true),
        refetchInterval: POLLING.MESSAGES,
        refetchIntervalInBackground: false,
    });
}

export function useSendMessage(requestId: string) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: CreateMessagePayload) => sendMessage(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: messageKeys.byRequest(requestId),
            });
        },
    });
}
