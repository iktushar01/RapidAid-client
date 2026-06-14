/** Polling intervals (ms) — REST-only refresh cadence */
export const POLLING = {
    REQUESTS_LIST: 30_000,
    REQUEST_DETAIL: 15_000,
    MATCHES: 15_000,
    NOTIFICATIONS: 30_000,
    MESSAGES: 8_000,
} as const;

export const formatLastUpdated = (date: Date | number | undefined) => {
    if (!date) return "Never";
    const value = typeof date === "number" ? date : date.getTime();
    return new Date(value).toLocaleTimeString(undefined, {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
    });
};
