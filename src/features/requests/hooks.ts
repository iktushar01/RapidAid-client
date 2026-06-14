"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { POLLING } from "@/lib/polling";
import {
    createRequest,
    createResponse,
    getMatches,
    getRequestById,
    getRequests,
} from "./api";
import type { CreateRequestPayload, CreateResponsePayload, RequestFilters } from "./types";

export const requestKeys = {
    all: ["requests"] as const,
    list: (filters?: RequestFilters) => [...requestKeys.all, "list", filters] as const,
    detail: (id: string) => [...requestKeys.all, "detail", id] as const,
    matches: (id: string) => [...requestKeys.all, "matches", id] as const,
};

export function useRequests(filters?: RequestFilters) {
    return useQuery({
        queryKey: requestKeys.list(filters),
        queryFn: () => getRequests(filters),
        refetchInterval: POLLING.REQUESTS_LIST,
        refetchIntervalInBackground: false,
    });
}

export function useRequest(id: string) {
    return useQuery({
        queryKey: requestKeys.detail(id),
        queryFn: () => getRequestById(id),
        enabled: Boolean(id),
        refetchInterval: POLLING.REQUEST_DETAIL,
        refetchIntervalInBackground: false,
    });
}

export function useMatches(id: string, enabled = false) {
    return useQuery({
        queryKey: requestKeys.matches(id),
        queryFn: () => getMatches(id),
        enabled: Boolean(id) && enabled,
    });
}

export function useCreateRequest() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: CreateRequestPayload) => createRequest(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: requestKeys.all });
        },
    });
}

export function useCreateResponse() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: CreateResponsePayload) => createResponse(payload),
        onSuccess: (_data, variables) => {
            queryClient.invalidateQueries({ queryKey: requestKeys.detail(variables.requestId) });
            queryClient.invalidateQueries({ queryKey: requestKeys.all });
        },
    });
}
