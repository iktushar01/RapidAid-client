"use client";

import { Sparkles, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import type { AiAnalyzeResult } from "@/features/ai/api";
import {
    formatBloodGroup,
    REQUEST_TYPES,
    URGENCY_LEVELS,
} from "@/features/requests/utils";

interface AiSuggestionCardProps {
    suggestion: AiAnalyzeResult;
    onApply: () => void;
    onDismiss: () => void;
}

export function AiSuggestionCard({
    suggestion,
    onApply,
    onDismiss,
}: AiSuggestionCardProps) {
    const typeLabel =
        REQUEST_TYPES.find((t) => t.value === suggestion.type)?.label ??
        suggestion.type;
    const urgencyLabel =
        URGENCY_LEVELS.find((u) => u.value === suggestion.urgency)?.label ??
        suggestion.urgency;

    return (
        <Card className="border-violet-500/30 bg-violet-500/5">
            <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-3">
                    <div>
                        <CardTitle className="flex items-center gap-2 text-base">
                            <Sparkles className="size-4 text-violet-500" />
                            AI Suggestions
                        </CardTitle>
                        <CardDescription className="mt-1">
                            Review before submitting — urgency score{" "}
                            {suggestion.urgencyScore}/10
                        </CardDescription>
                    </div>
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="size-8 shrink-0"
                        onClick={onDismiss}
                    >
                        <X className="size-4" />
                    </Button>
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="grid gap-3 sm:grid-cols-2">
                    <SuggestionRow label="Suggested type" value={typeLabel} />
                    <SuggestionRow label="Suggested urgency" value={urgencyLabel} />
                    {suggestion.suggestedBloodGroup ? (
                        <SuggestionRow
                            label="Blood group"
                            value={formatBloodGroup(suggestion.suggestedBloodGroup)}
                        />
                    ) : null}
                    {suggestion.locationGuess ? (
                        <SuggestionRow
                            label="Location hint"
                            value={suggestion.locationGuess}
                        />
                    ) : null}
                </div>

                {suggestion.tags.length > 0 ? (
                    <div>
                        <p className="mb-2 text-xs font-medium text-muted-foreground">
                            Extracted tags
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                            {suggestion.tags.map((tag) => (
                                <Badge key={tag} variant="secondary" className="text-[10px]">
                                    {tag}
                                </Badge>
                            ))}
                        </div>
                    </div>
                ) : null}

                <Button
                    type="button"
                    onClick={onApply}
                    className="w-full gap-2 bg-violet-600 hover:bg-violet-500 sm:w-auto"
                >
                    <Sparkles className="size-4" />
                    Apply suggestion
                </Button>
            </CardContent>
        </Card>
    );
}

function SuggestionRow({ label, value }: { label: string; value: string }) {
    return (
        <div className="rounded-lg border bg-background/60 px-3 py-2">
            <p className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
                {label}
            </p>
            <p className="mt-0.5 text-sm font-semibold">{value}</p>
        </div>
    );
}
