"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import type { RequestFilters } from "@/features/requests/types";
import { REQUEST_TYPES, URGENCY_LEVELS } from "@/features/requests/utils";

interface RequestFiltersBarProps {
    filters: RequestFilters;
    onChange: (filters: RequestFilters) => void;
}

export function RequestFiltersBar({ filters, onChange }: RequestFiltersBarProps) {
    return (
        <div className="grid gap-4 rounded-xl border bg-card p-4 sm:grid-cols-3">
            <div className="space-y-2">
                <Label htmlFor="filter-type">Type</Label>
                <Select
                    value={filters.type || "ALL"}
                    onValueChange={(value) =>
                        onChange({
                            ...filters,
                            type: value === "ALL" ? "" : (value as RequestFilters["type"]),
                        })
                    }
                >
                    <SelectTrigger id="filter-type" className="w-full">
                        <SelectValue placeholder="All types" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="ALL">All types</SelectItem>
                        {REQUEST_TYPES.map((t) => (
                            <SelectItem key={t.value} value={t.value}>
                                {t.label}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            <div className="space-y-2">
                <Label htmlFor="filter-urgency">Urgency</Label>
                <Select
                    value={filters.urgency || "ALL"}
                    onValueChange={(value) =>
                        onChange({
                            ...filters,
                            urgency: value === "ALL" ? "" : (value as RequestFilters["urgency"]),
                        })
                    }
                >
                    <SelectTrigger id="filter-urgency" className="w-full">
                        <SelectValue placeholder="All urgency" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="ALL">All urgency</SelectItem>
                        {URGENCY_LEVELS.map((u) => (
                            <SelectItem key={u.value} value={u.value}>
                                {u.label}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            <div className="space-y-2">
                <Label htmlFor="filter-location">Location</Label>
                <Input
                    id="filter-location"
                    placeholder="Search location..."
                    value={filters.location ?? ""}
                    onChange={(e) =>
                        onChange({ ...filters, location: e.target.value })
                    }
                />
            </div>
        </div>
    );
}
