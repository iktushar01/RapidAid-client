import type { BloodGroup } from "@/features/requests/types";
import { formatBloodGroup } from "@/features/requests/utils";
import type {
    CompatibilityLevel,
    MatchedDonor,
    MatchRequestContext,
    ScoreTier,
} from "./types";

const BLOOD_COMPATIBILITY: Record<string, string[]> = {
    O_NEG: ["A_POS", "A_NEG", "B_POS", "B_NEG", "AB_POS", "AB_NEG", "O_POS", "O_NEG"],
    O_POS: ["A_POS", "B_POS", "AB_POS", "O_POS"],
    A_NEG: ["A_POS", "A_NEG", "AB_POS", "AB_NEG"],
    A_POS: ["A_POS", "AB_POS"],
    B_NEG: ["B_POS", "B_NEG", "AB_POS", "AB_NEG"],
    B_POS: ["B_POS", "AB_POS"],
    AB_NEG: ["AB_POS", "AB_NEG"],
    AB_POS: ["AB_POS"],
};

export const filterValidMatches = (donors: MatchedDonor[]) =>
    donors.filter((donor) => donor.score > 0);

export const sortDonorsByScore = (donors: MatchedDonor[]) =>
    [...filterValidMatches(donors)].sort((a, b) => b.score - a.score);

export const getCompatibilityLevel = (
    request: MatchRequestContext,
    donorBloodGroup: string | null,
): CompatibilityLevel => {
    if (request.type !== "BLOOD" || !request.bloodGroupNeeded || !donorBloodGroup) {
        return request.type === "BLOOD" ? "none" : "general";
    }

    if (request.bloodGroupNeeded === donorBloodGroup) {
        return "perfect";
    }

    const compatible =
        BLOOD_COMPATIBILITY[donorBloodGroup]?.includes(request.bloodGroupNeeded) ??
        false;

    return compatible ? "compatible" : "none";
};

export const getCompatibilityLabel = (level: CompatibilityLevel) => {
    switch (level) {
        case "perfect":
            return "Perfect Match";
        case "compatible":
            return "Compatible";
        case "general":
            return "Can Assist";
        default:
            return "Not Compatible";
    }
};

export const getScoreTier = (score: number, topScore: number): ScoreTier => {
    if (score === topScore) return "high";
    if (score >= topScore * 0.75) return "medium";
    return "low";
};

export const scoreTierClass: Record<ScoreTier, string> = {
    high: "text-emerald-600 dark:text-emerald-400",
    medium: "text-amber-600 dark:text-amber-400",
    low: "text-muted-foreground",
};

export const scoreTierBgClass: Record<ScoreTier, string> = {
    high: "bg-emerald-500/10 border-emerald-500/30",
    medium: "bg-amber-500/10 border-amber-500/30",
    low: "bg-muted/50 border-border",
};

export const compatibilityBadgeClass: Record<CompatibilityLevel, string> = {
    perfect: "bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950 dark:text-emerald-200",
    compatible: "bg-sky-100 text-sky-800 border-sky-200 dark:bg-sky-950 dark:text-sky-200",
    general: "bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-900 dark:text-slate-300",
    none: "bg-red-100 text-red-800 border-red-200 dark:bg-red-950 dark:text-red-200",
};

export const formatDonorBloodGroup = (group: string | null) =>
    formatBloodGroup(group as BloodGroup | null);

export const hasUserResponded = (
    request: MatchRequestContext,
    userId?: string | null,
) => {
    if (!userId) return false;
    return (request.responses ?? []).some((r) => r.donorId === userId);
};

export const canDonorRespond = (role?: string | null) =>
    role === "DONOR" || role === "ADMIN";
