"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { Lock, MessageSquare, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { LastUpdatedBar } from "@/components/shared/LastUpdatedBar";
import { QueryErrorRetry } from "@/components/shared/QueryErrorRetry";
import { ChatSkeleton } from "@/components/chat/ChatSkeleton";
import { MessageBubble } from "@/components/chat/MessageBubble";
import { useMessages, useSendMessage } from "@/features/messages/hooks";
import type { EmergencyRequest } from "@/features/requests/types";

interface ChatPanelProps {
    request: EmergencyRequest;
    currentUserId: string;
}

export function ChatPanel({ request, currentUserId }: ChatPanelProps) {
    const [content, setContent] = useState("");
    const bottomRef = useRef<HTMLDivElement>(null);

    const isClosed =
        request.status === "RESOLVED" || request.status === "CANCELLED";

    const participants = useMemo(() => {
        const list: { id: string; name: string; role: string }[] = [];

        if (request.user) {
            list.push({
                id: request.userId,
                name: request.user.name,
                role: "Requester",
            });
        }

        for (const response of request.responses ?? []) {
            if (response.donor && response.donorId !== request.userId) {
                if (!list.some((p) => p.id === response.donorId)) {
                    list.push({
                        id: response.donorId,
                        name: response.donor.name,
                        role: "Donor",
                    });
                }
            }
        }

        return list.filter((p) => p.id !== currentUserId);
    }, [request, currentUserId]);

    const [receiverId, setReceiverId] = useState(participants[0]?.id ?? "");

    useEffect(() => {
        if (!receiverId && participants[0]?.id) {
            setReceiverId(participants[0].id);
        }
    }, [participants, receiverId]);

    const {
        data: messages,
        isLoading,
        isError,
        error,
        refetch,
        dataUpdatedAt,
        isFetching,
    } = useMessages(request.id);

    const sendMessage = useSendMessage(request.id);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages?.length]);

    const handleSend = async () => {
        const trimmed = content.trim();
        if (!trimmed) return;

        if (!receiverId) {
            toast.error("Select a participant to message");
            return;
        }

        try {
            await sendMessage.mutateAsync({
                requestId: request.id,
                receiverId,
                content: trimmed,
            });
            setContent("");
        } catch (err) {
            toast.error(
                err instanceof Error ? err.message : "Failed to send message",
            );
        }
    };

    return (
        <div className="flex min-h-[60vh] flex-col overflow-hidden rounded-xl border bg-card shadow-sm">
            <div className="border-b px-4 py-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                        <MessageSquare className="size-4 text-red-600" />
                        <h2 className="text-sm font-semibold">Request Chat</h2>
                    </div>
                    {isClosed ? (
                        <span className="inline-flex items-center gap-1 rounded-full border border-muted-foreground/30 bg-muted px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
                            <Lock className="size-3" />
                            Request closed
                        </span>
                    ) : null}
                </div>
            </div>

            <LastUpdatedBar
                updatedAt={dataUpdatedAt}
                isFetching={isFetching}
                onRefresh={() => void refetch()}
                className="rounded-none border-x-0 border-t-0"
            />

            <div className="flex-1 space-y-3 overflow-y-auto px-3 py-4 sm:px-4">
                {isLoading ? <ChatSkeleton /> : null}

                {isError ? (
                    <QueryErrorRetry
                        message={
                            error instanceof Error
                                ? error.message
                                : "Failed to load messages"
                        }
                        onRetry={() => void refetch()}
                        isRetrying={isFetching}
                    />
                ) : null}

                {!isLoading && !isError && (messages?.length ?? 0) === 0 ? (
                    <div className="flex h-full min-h-48 flex-col items-center justify-center text-center">
                        <MessageSquare className="size-10 text-muted-foreground/40" />
                        <p className="mt-3 text-sm font-medium">No messages yet</p>
                        <p className="mt-1 max-w-xs text-xs text-muted-foreground">
                            Start coordinating with {participants[0]?.name ?? "participants"} about this emergency.
                        </p>
                    </div>
                ) : null}

                {!isLoading && !isError
                    ? messages?.map((message) => (
                          <MessageBubble
                              key={message.id}
                              message={message}
                              currentUserId={currentUserId}
                              requesterId={request.userId}
                          />
                      ))
                    : null}
                <div ref={bottomRef} />
            </div>

            <div className="border-t bg-muted/20 p-3 sm:p-4">
                {participants.length > 1 ? (
                    <div className="mb-3">
                        <Select value={receiverId} onValueChange={setReceiverId}>
                            <SelectTrigger className="h-9 text-xs">
                                <SelectValue placeholder="Message participant" />
                            </SelectTrigger>
                            <SelectContent>
                                {participants.map((p) => (
                                    <SelectItem key={p.id} value={p.id}>
                                        {p.name} ({p.role})
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                ) : null}

                <div className="flex flex-col gap-2 sm:flex-row sm:items-end">
                    <Textarea
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        placeholder={
                            isClosed
                                ? "This request is closed — messaging is disabled"
                                : "Type your message..."
                        }
                        disabled={isClosed || sendMessage.isPending}
                        rows={2}
                        className="min-h-10 resize-none text-sm"
                        onKeyDown={(e) => {
                            if (e.key === "Enter" && !e.shiftKey) {
                                e.preventDefault();
                                if (!isClosed) void handleSend();
                            }
                        }}
                    />
                    <Button
                        type="button"
                        onClick={() => void handleSend()}
                        disabled={
                            isClosed ||
                            sendMessage.isPending ||
                            !content.trim() ||
                            !receiverId
                        }
                        className="shrink-0 gap-1.5 bg-red-600 hover:bg-red-500 sm:px-6"
                    >
                        <Send className="size-4" />
                        Send
                    </Button>
                </div>
            </div>
        </div>
    );
}
