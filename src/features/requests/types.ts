export type RequestType = "BLOOD" | "ACCIDENT" | "HELP";
export type Urgency = "LOW" | "MEDIUM" | "CRITICAL";
export type RequestStatus = "PENDING" | "ACCEPTED" | "RESOLVED" | "CANCELLED";
export type ResponseStatus = "PENDING" | "ACCEPTED" | "DECLINED";

export type BloodGroup =
    | "A_POS"
    | "A_NEG"
    | "B_POS"
    | "B_NEG"
    | "AB_POS"
    | "AB_NEG"
    | "O_POS"
    | "O_NEG";

export interface RequestUser {
    id: string;
    name: string;
    email: string;
    bloodGroup: BloodGroup | null;
    location: string;
    role: string;
}

export interface EmergencyRequest {
    id: string;
    userId: string;
    type: RequestType;
    bloodGroupNeeded: BloodGroup | null;
    location: string;
    urgency: Urgency;
    status: RequestStatus;
    description: string;
    aiUrgencyScore: number | null;
    aiTags: string[];
    createdAt: string;
    updatedAt: string;
    user?: RequestUser;
    responses?: RequestResponse[];
    matchedDonorsSummary?: DonorMatch[];
    _count?: { responses: number };
}

export interface RequestResponse {
    id: string;
    requestId: string;
    donorId: string;
    status: ResponseStatus;
    note: string | null;
    createdAt: string;
    updatedAt: string;
    donor?: {
        id: string;
        name: string;
        bloodGroup: BloodGroup | null;
        location: string;
        isAvailable: boolean;
    };
}

export interface DonorMatch {
    donorId: string;
    name: string;
    bloodGroup: string | null;
    score: number;
    distanceKm?: number;
    isAvailable?: boolean;
}

export interface CreateRequestPayload {
    type: RequestType;
    urgency: Urgency;
    location: string;
    description: string;
    bloodGroupNeeded?: BloodGroup;
}

export interface RequestFilters {
    type?: RequestType | "";
    urgency?: Urgency | "";
    location?: string;
}

export interface CreateResponsePayload {
    requestId: string;
    note?: string;
}
