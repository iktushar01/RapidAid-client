import { apiPost } from "@/lib/axios";
import type { BloodGroup, RequestType, Urgency } from "@/features/requests/types";

export interface AiAnalyzeRequestInput {
    message: string;
}

export interface AiAnalyzeResult {
    type: RequestType;
    urgencyScore: number;
    urgency: Urgency;
    tags: string[];
    suggestedBloodGroup: BloodGroup | null;
    locationGuess: string | null;
    logId?: string;
}

export async function analyzeRequest(input: AiAnalyzeRequestInput) {
    const res = await apiPost<AiAnalyzeResult>("/ai/analyze-request", input);
    return res.data;
}
