"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { POLLING } from "@/lib/polling";
import {
    fetchMatchRequest,
    fetchMatchedDonors,
    submitDonorResponse,
} from "./api";
import type { CreateMatchResponsePayload } from "./types";
import { requestKeys } from "@/features/requests/hooks";

export const matchingKeys = {
    all: ["matching"] as const,
    donors: (requestId: string) =>
        [...matchingKeys.all, "donors", requestId] as const,
    request: (requestId: string) =>
        [...matchingKeys.all, "request", requestId] as const,
};

export function useMatchedDonors(requestId: string) {
    return useQuery({
        queryKey: matchingKeys.donors(requestId),
        queryFn: () => fetchMatchedDonors(requestId),
        enabled: Boolean(requestId),
        refetchInterval: POLLING.MATCHES,
        refetchIntervalInBackground: false,
    });
}

export function useMatchRequest(requestId: string) {
    return useQuery({
        queryKey: matchingKeys.request(requestId),
        queryFn: () => fetchMatchRequest(requestId),
        enabled: Boolean(requestId),
        refetchInterval: POLLING.REQUEST_DETAIL,
        refetchIntervalInBackground: false,
    });
}

export function useRespondToRequest(requestId: string) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: CreateMatchResponsePayload) =>
            submitDonorResponse(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: matchingKeys.donors(requestId),
            });
            queryClient.invalidateQueries({
                queryKey: matchingKeys.request(requestId),
            });
            queryClient.invalidateQueries({
                queryKey: requestKeys.detail(requestId),
            });
            queryClient.invalidateQueries({ queryKey: requestKeys.all });
        },
    });
}
