import type { BloodGroup, RequestStatus, RequestType, Urgency } from "./types";

export const BLOOD_GROUPS: { value: BloodGroup; label: string }[] = [
    { value: "A_POS", label: "A+" },
    { value: "A_NEG", label: "A-" },
    { value: "B_POS", label: "B+" },
    { value: "B_NEG", label: "B-" },
    { value: "AB_POS", label: "AB+" },
    { value: "AB_NEG", label: "AB-" },
    { value: "O_POS", label: "O+" },
    { value: "O_NEG", label: "O-" },
];

export const REQUEST_TYPES: { value: RequestType; label: string }[] = [
    { value: "BLOOD", label: "Blood" },
    { value: "ACCIDENT", label: "Accident" },
    { value: "HELP", label: "Help" },
];

export const URGENCY_LEVELS: { value: Urgency; label: string }[] = [
    { value: "CRITICAL", label: "Critical" },
    { value: "MEDIUM", label: "Medium" },
    { value: "LOW", label: "Low" },
];

export const urgencyBadgeClass: Record<Urgency, string> = {
    CRITICAL: "bg-red-100 text-red-800 border-red-200 dark:bg-red-950 dark:text-red-200",
    MEDIUM: "bg-amber-100 text-amber-900 border-amber-200 dark:bg-amber-950 dark:text-amber-200",
    LOW: "bg-emerald-100 text-emerald-900 border-emerald-200 dark:bg-emerald-950 dark:text-emerald-200",
};

export const typeBadgeClass: Record<RequestType, string> = {
    BLOOD: "bg-rose-100 text-rose-900 border-rose-200",
    ACCIDENT: "bg-orange-100 text-orange-900 border-orange-200",
    HELP: "bg-sky-100 text-sky-900 border-sky-200",
};

export const statusBadgeClass: Record<RequestStatus, string> = {
    PENDING: "bg-yellow-100 text-yellow-900 border-yellow-200",
    ACCEPTED: "bg-blue-100 text-blue-900 border-blue-200",
    RESOLVED: "bg-emerald-100 text-emerald-900 border-emerald-200",
    CANCELLED: "bg-gray-100 text-gray-700 border-gray-200",
};

export const formatBloodGroup = (group: string | null | undefined) => {
    if (!group) return "N/A";
    return BLOOD_GROUPS.find((g) => g.value === group)?.label ?? group;
};

export const formatDate = (value: string) =>
    new Date(value).toLocaleString(undefined, {
        dateStyle: "medium",
        timeStyle: "short",
    });

export const truncate = (text: string, max = 120) =>
    text.length > max ? `${text.slice(0, max)}…` : text;
