export interface MessageUser {
    id: string;
    name: string;
    role: string;
}

export interface RequestMessage {
    id: string;
    requestId: string;
    senderId: string;
    receiverId: string;
    content: string;
    isRead: boolean;
    createdAt: string;
    sender?: MessageUser;
    receiver?: MessageUser;
}

export interface CreateMessagePayload {
    requestId: string;
    receiverId: string;
    content: string;
}
