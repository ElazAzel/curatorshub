import type { EntityRef } from "@/domain/models/common";

export type Chat = {
  id: string;
  type: "general" | "direct" | "case" | "system";
  title: string;
  participantId?: string;
  memberIds: string[];
  createdAt: string;
  lastMessageAt: string;
};

export type ChatMessage = {
  id: string;
  chatId: string;
  authorId: string;
  body: string;
  kind: "message" | "system";
  createdAt: string;
  readBy: string[];
};

export type Notification = {
  id: string;
  userId: string;
  type: "chat" | "escalation" | "report" | "assignment" | "system";
  title: string;
  body: string;
  entityRef?: EntityRef;
  readAt?: string;
  createdAt: string;
};
