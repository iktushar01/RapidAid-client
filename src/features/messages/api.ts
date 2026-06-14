import { apiGet, apiPost } from "@/lib/axios";
import type { CreateMessagePayload, RequestMessage } from "./types";

export async function fetchMessages(requestId: string) {
    const res = await apiGet<RequestMessage[]>(`/messages/${requestId}`);
    return res.data;
}

export async function sendMessage(payload: CreateMessagePayload) {
    const res = await apiPost<RequestMessage>("/messages", payload);
    return res.data;
}
