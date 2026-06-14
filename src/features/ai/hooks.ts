"use client";

import { useMutation } from "@tanstack/react-query";
import { analyzeRequest } from "./api";
import type { AiAnalyzeRequestInput } from "./api";

export function useAnalyzeRequest() {
    return useMutation({
        mutationFn: (input: AiAnalyzeRequestInput) => analyzeRequest(input),
    });
}
