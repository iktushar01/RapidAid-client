"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { AiSuggestionCard } from "@/components/ai/AiSuggestionCard";
import { useAnalyzeRequest } from "@/features/ai/hooks";
import type { AiAnalyzeResult } from "@/features/ai/api";
import { useCreateRequest } from "@/features/requests/hooks";
import type { BloodGroup, RequestType, Urgency } from "@/features/requests/types";
import { BLOOD_GROUPS, REQUEST_TYPES, URGENCY_LEVELS } from "@/features/requests/utils";

export function CreateRequestForm() {
    const router = useRouter();
    const createRequest = useCreateRequest();
    const analyzeRequest = useAnalyzeRequest();

    const [type, setType] = useState<RequestType | "">("");
    const [urgency, setUrgency] = useState<Urgency | "">("");
    const [location, setLocation] = useState("");
    const [description, setDescription] = useState("");
    const [bloodGroupNeeded, setBloodGroupNeeded] = useState<BloodGroup | "">("");
    const [aiSuggestion, setAiSuggestion] = useState<AiAnalyzeResult | null>(null);

    const buildAnalysisMessage = () => {
        const parts = [description.trim(), location.trim()].filter(Boolean);
        return parts.join(". ");
    };

    const handleAnalyze = async () => {
        const message = buildAnalysisMessage();
        if (!message) {
            toast.error("Add a description or location to analyze");
            return;
        }

        try {
            const result = await analyzeRequest.mutateAsync({ message });
            setAiSuggestion(result);
            toast.success("AI analysis ready — review suggestions below");
        } catch (error) {
            toast.error(
                error instanceof Error ? error.message : "AI analysis failed",
            );
        }
    };

    const handleApplySuggestion = () => {
        if (!aiSuggestion) return;

        setType(aiSuggestion.type);
        setUrgency(aiSuggestion.urgency);
        if (aiSuggestion.locationGuess && !location.trim()) {
            setLocation(aiSuggestion.locationGuess);
        }
        if (aiSuggestion.suggestedBloodGroup) {
            setBloodGroupNeeded(aiSuggestion.suggestedBloodGroup);
        }
        toast.success("Suggestions applied to the form");
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!type || !urgency || !location.trim() || !description.trim()) {
            toast.error("Please fill in all required fields");
            return;
        }

        if (type === "BLOOD" && !bloodGroupNeeded) {
            toast.error("Blood group is required for blood requests");
            return;
        }

        try {
            const res = await createRequest.mutateAsync({
                type,
                urgency,
                location: location.trim(),
                description: description.trim(),
                ...(type === "BLOOD" && bloodGroupNeeded
                    ? { bloodGroupNeeded }
                    : {}),
            });
            toast.success(res.message || "Emergency request created");
            router.push("/requests");
        } catch (error) {
            toast.error(
                error instanceof Error ? error.message : "Failed to create request",
            );
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="mx-auto max-w-2xl space-y-6 rounded-xl border bg-card p-6 shadow-sm"
        >
            <div className="space-y-2">
                <Label>Request Type *</Label>
                <Select value={type} onValueChange={(v) => setType(v as RequestType)}>
                    <SelectTrigger>
                        <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                        {REQUEST_TYPES.map((t) => (
                            <SelectItem key={t.value} value={t.value}>
                                {t.label}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            <div className="space-y-2">
                <Label>Urgency *</Label>
                <Select value={urgency} onValueChange={(v) => setUrgency(v as Urgency)}>
                    <SelectTrigger>
                        <SelectValue placeholder="Select urgency" />
                    </SelectTrigger>
                    <SelectContent>
                        {URGENCY_LEVELS.map((u) => (
                            <SelectItem key={u.value} value={u.value}>
                                {u.label}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            {type === "BLOOD" ? (
                <div className="space-y-2">
                    <Label>Blood Group Needed *</Label>
                    <Select
                        value={bloodGroupNeeded}
                        onValueChange={(v) => setBloodGroupNeeded(v as BloodGroup)}
                    >
                        <SelectTrigger>
                            <SelectValue placeholder="Select blood group" />
                        </SelectTrigger>
                        <SelectContent>
                            {BLOOD_GROUPS.map((g) => (
                                <SelectItem key={g.value} value={g.value}>
                                    {g.label}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
            ) : null}

            <div className="space-y-2">
                <Label htmlFor="location">Location *</Label>
                <Input
                    id="location"
                    placeholder="City name or lat,lng"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="description">Description *</Label>
                <Textarea
                    id="description"
                    rows={5}
                    placeholder="Describe the emergency situation..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />
            </div>

            <Button
                type="button"
                variant="outline"
                className="gap-2 border-violet-500/30 text-violet-700 hover:bg-violet-500/10 dark:text-violet-300"
                onClick={() => void handleAnalyze()}
                disabled={analyzeRequest.isPending}
            >
                <Sparkles className="size-4" />
                {analyzeRequest.isPending ? "Analyzing..." : "Analyze with AI"}
            </Button>

            {aiSuggestion ? (
                <AiSuggestionCard
                    suggestion={aiSuggestion}
                    onApply={handleApplySuggestion}
                    onDismiss={() => setAiSuggestion(null)}
                />
            ) : null}

            <div className="flex flex-col gap-3 sm:flex-row">
                <Button type="submit" disabled={createRequest.isPending}>
                    {createRequest.isPending ? "Submitting..." : "Create Request"}
                </Button>
                <Button type="button" variant="outline" onClick={() => router.push("/requests")}>
                    Cancel
                </Button>
            </div>
        </form>
    );
}
