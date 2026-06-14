export interface Coordinates {
    lat: number;
    lng: number;
}

export const parseCoordinates = (location: string): Coordinates | null => {
    const parts = location.split(",").map((s) => s.trim());
    if (parts.length !== 2) return null;

    const lat = Number.parseFloat(parts[0]!);
    const lng = Number.parseFloat(parts[1]!);

    if (
        Number.isNaN(lat) ||
        Number.isNaN(lng) ||
        lat < -90 ||
        lat > 90 ||
        lng < -180 ||
        lng > 180
    ) {
        return null;
    }

    return { lat, lng };
};

/** Bangladesh city centroids for map fallback when coords are city names */
const CITY_COORDS: Record<string, Coordinates> = {
    dhaka: { lat: 23.8103, lng: 90.4125 },
    chittagong: { lat: 22.3569, lng: 91.7832 },
    chattogram: { lat: 22.3569, lng: 91.7832 },
    sylhet: { lat: 24.8949, lng: 91.8687 },
    rajshahi: { lat: 24.3745, lng: 88.6042 },
    khulna: { lat: 22.8456, lng: 89.5403 },
    barishal: { lat: 22.701, lng: 90.3534 },
    rangpur: { lat: 25.7439, lng: 89.2752 },
    mymensingh: { lat: 24.7471, lng: 90.4203 },
};

export const resolveMapCoordinates = (location: string): Coordinates | null => {
    const coords = parseCoordinates(location);
    if (coords) return coords;

    const city = location.trim().toLowerCase().split(",")[0]?.trim() ?? "";
    return CITY_COORDS[city] ?? null;
};
