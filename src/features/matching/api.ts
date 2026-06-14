import { apiGet, apiPost } from "@/lib/axios";
import type { EmergencyRequest } from "@/features/requests/types";
import type {
    CreateMatchResponsePayload,
    MatchedDonor,
} from "./types";

export async function fetchMatchedDonors(requestId: string) {
    const res = await apiGet<MatchedDonor[]>(`/requests/${requestId}/match`);
    return res.data;
}

export async function fetchMatchRequest(requestId: string) {
    const res = await apiGet<EmergencyRequest>(`/requests/${requestId}`);
    return res.data;
}

export async function submitDonorResponse(payload: CreateMatchResponsePayload) {
    const res = await apiPost("/responses", {
        requestId: payload.requestId,
        note: payload.note ?? "I can help immediately",
    });
    return res;
}
