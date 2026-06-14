import { apiGet, apiPatch, apiPost } from "@/lib/axios";
import type {
    CreateRequestPayload,
    CreateResponsePayload,
    DonorMatch,
    EmergencyRequest,
    RequestFilters,
} from "./types";

const buildParams = (filters?: RequestFilters) => {
    const params: Record<string, string> = {};
    if (filters?.type) params.type = filters.type;
    if (filters?.urgency) params.urgency = filters.urgency;
    if (filters?.location?.trim()) params.location = filters.location.trim();
    return params;
};

export async function getRequests(filters?: RequestFilters) {
    const res = await apiGet<EmergencyRequest[]>("/requests", buildParams(filters));
    return res.data;
}

export async function createRequest(payload: CreateRequestPayload) {
    const res = await apiPost<EmergencyRequest>("/requests", payload);
    return res;
}

export async function getRequestById(id: string) {
    const res = await apiGet<EmergencyRequest>(`/requests/${id}`);
    return res.data;
}

export async function getMatches(id: string) {
    const res = await apiGet<DonorMatch[]>(`/requests/${id}/match`);
    return res.data;
}

export async function createResponse(payload: CreateResponsePayload) {
    const res = await apiPost("/responses", payload);
    return res;
}

export async function updateRequestStatus(id: string, status: string) {
    const res = await apiPatch<EmergencyRequest>(`/requests/${id}/status`, { status });
    return res.data;
}
