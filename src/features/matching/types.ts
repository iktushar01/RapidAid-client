import type {
    BloodGroup,
    EmergencyRequest,
    RequestType,
    Urgency,
} from "@/features/requests/types";

export interface MatchedDonor {
    donorId: string;
    name: string;
    bloodGroup: string | null;
    location?: string;
    score: number;
    distanceKm?: number;
    isAvailable?: boolean;
}

export interface MatchPageRequest {
    id: string;
    type: RequestType;
    urgency: Urgency;
    location: string;
    bloodGroupNeeded: BloodGroup | null;
    responses?: { donorId: string }[];
}

export type MatchRequestContext = Pick<
    EmergencyRequest,
    "id" | "type" | "urgency" | "location" | "bloodGroupNeeded" | "responses"
>;

export interface CreateMatchResponsePayload {
    requestId: string;
    note?: string;
}

export type ScoreTier = "high" | "medium" | "low";

export type CompatibilityLevel = "perfect" | "compatible" | "general" | "none";
