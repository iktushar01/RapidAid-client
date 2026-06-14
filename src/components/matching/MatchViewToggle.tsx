"use client";

import { LayoutGrid, Map } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type MatchViewMode = "list" | "map";

interface MatchViewToggleProps {
    mode: MatchViewMode;
    onChange: (mode: MatchViewMode) => void;
    className?: string;
}

export function MatchViewToggle({
    mode,
    onChange,
    className,
}: MatchViewToggleProps) {
    return (
        <div
            className={cn(
                "inline-flex rounded-lg border bg-muted/40 p-1",
                className,
            )}
        >
            <Button
                type="button"
                variant={mode === "list" ? "default" : "ghost"}
                size="sm"
                className="h-8 gap-1.5 text-xs"
                onClick={() => onChange("list")}
            >
                <LayoutGrid className="size-3.5" />
                List
            </Button>
            <Button
                type="button"
                variant={mode === "map" ? "default" : "ghost"}
                size="sm"
                className="h-8 gap-1.5 text-xs"
                onClick={() => onChange("map")}
            >
                <Map className="size-3.5" />
                Map
            </Button>
        </div>
    );
}
