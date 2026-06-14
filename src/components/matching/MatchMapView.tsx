"use client";

import { useMemo } from "react";
import { MapPin, Navigation } from "lucide-react";
import type { MatchedDonor } from "@/features/matching/types";
import { resolveMapCoordinates } from "@/lib/location";
import { cn } from "@/lib/utils";

interface MapPoint {
    id: string;
    label: string;
    lat: number;
    lng: number;
    distanceKm?: number;
    isRequest?: boolean;
    isTop?: boolean;
    rank?: number;
}

interface MatchMapViewProps {
    requestLocation: string;
    donors: MatchedDonor[];
    className?: string;
}

function projectPoints(points: MapPoint[]) {
    if (!points.length) return { projected: [], bounds: null };

    const lats = points.map((p) => p.lat);
    const lngs = points.map((p) => p.lng);
    const minLat = Math.min(...lats);
    const maxLat = Math.max(...lats);
    const minLng = Math.min(...lngs);
    const maxLng = Math.max(...lngs);

    const latSpan = Math.max(maxLat - minLat, 0.02);
    const lngSpan = Math.max(maxLng - minLng, 0.02);

    const projected = points.map((point) => {
        const x = ((point.lng - minLng) / lngSpan) * 88 + 6;
        const y = 94 - ((point.lat - minLat) / latSpan) * 88;
        return { ...point, x, y };
    });

    return { projected, bounds: { minLat, maxLat, minLng, maxLng } };
}

export function MatchMapView({
    requestLocation,
    donors,
    className,
}: MatchMapViewProps) {
    const points = useMemo(() => {
        const result: MapPoint[] = [];
        const requestCoords = resolveMapCoordinates(requestLocation);

        if (requestCoords) {
            result.push({
                id: "request",
                label: "Request location",
                lat: requestCoords.lat,
                lng: requestCoords.lng,
                isRequest: true,
            });
        }

        donors.slice(0, 20).forEach((donor, index) => {
            const coords = donor.location
                ? resolveMapCoordinates(donor.location)
                : null;
            if (!coords) return;

            result.push({
                id: donor.donorId,
                label: donor.name,
                lat: coords.lat,
                lng: coords.lng,
                distanceKm: donor.distanceKm,
                isTop: index < 3,
                rank: index + 1,
            });
        });

        return result;
    }, [requestLocation, donors]);

    const { projected } = projectPoints(points);

    if (!projected.length) {
        return (
            <div
                className={cn(
                    "flex min-h-64 flex-col items-center justify-center rounded-2xl border border-dashed p-8 text-center",
                    className,
                )}
            >
                <MapPin className="size-10 text-muted-foreground/40" />
                <p className="mt-3 text-sm font-medium">Map unavailable</p>
                <p className="mt-1 max-w-sm text-xs text-muted-foreground">
                    Add coordinates (lat,lng) or recognized city names in request and
                    donor locations to enable the map view.
                </p>
            </div>
        );
    }

    return (
        <div
            className={cn(
                "relative overflow-hidden rounded-2xl border bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900",
                className,
            )}
        >
            <div
                className="absolute inset-0 opacity-20"
                style={{
                    backgroundImage:
                        "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
                    backgroundSize: "24px 24px",
                }}
            />

            <div className="relative aspect-[16/10] min-h-64 w-full sm:aspect-[16/9]">
                <svg
                    viewBox="0 0 100 100"
                    className="h-full w-full"
                    role="img"
                    aria-label="Donor matching map"
                >
                    {projected
                        .filter((p) => !p.isRequest)
                        .map((point) => (
                            <line
                                key={`line-${point.id}`}
                                x1={
                                    projected.find((p) => p.isRequest)?.x ?? 50
                                }
                                y1={
                                    projected.find((p) => p.isRequest)?.y ?? 50
                                }
                                x2={point.x}
                                y2={point.y}
                                stroke="rgba(255,255,255,0.12)"
                                strokeWidth="0.3"
                                strokeDasharray="1 1"
                            />
                        ))}

                    {projected.map((point) => (
                        <g key={point.id}>
                            <circle
                                cx={point.x}
                                cy={point.y}
                                r={point.isRequest ? 2.8 : point.isTop ? 2.2 : 1.6}
                                className={cn(
                                    point.isRequest
                                        ? "fill-red-500"
                                        : point.isTop
                                          ? "fill-amber-400"
                                          : "fill-emerald-400",
                                )}
                            />
                            {point.isTop && !point.isRequest ? (
                                <text
                                    x={point.x}
                                    y={point.y - 3.5}
                                    textAnchor="middle"
                                    className="fill-white text-[2.5px] font-bold"
                                >
                                    #{point.rank}
                                </text>
                            ) : null}
                        </g>
                    ))}
                </svg>

                {projected.map((point) => (
                    <div
                        key={`tooltip-${point.id}`}
                        className="pointer-events-none absolute"
                        style={{
                            left: `${point.x}%`,
                            top: `${point.y}%`,
                            transform: "translate(-50%, -140%)",
                        }}
                    >
                        <div
                            className={cn(
                                "whitespace-nowrap rounded-md px-2 py-1 text-[10px] font-medium shadow-lg",
                                point.isRequest
                                    ? "bg-red-600 text-white"
                                    : "bg-white/95 text-slate-900",
                            )}
                        >
                            {point.isRequest ? (
                                <span className="inline-flex items-center gap-1">
                                    <Navigation className="inline size-2.5" />
                                    {point.label}
                                </span>
                            ) : (
                                <>
                                    {point.label}
                                    {point.distanceKm !== undefined
                                        ? ` · ${point.distanceKm.toFixed(1)} km`
                                        : ""}
                                </>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            <div className="flex flex-wrap gap-4 border-t border-white/10 bg-black/30 px-4 py-3 text-[10px] text-white/80">
                <span className="inline-flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-red-500" />
                    Request
                </span>
                <span className="inline-flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-amber-400" />
                    Top 3 donors
                </span>
                <span className="inline-flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-emerald-400" />
                    Other donors
                </span>
            </div>
        </div>
    );
}
