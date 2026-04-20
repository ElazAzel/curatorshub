"use client";

import Link from "next/link";

import type { Chat, ChatMessage } from "@/domain/models/chat";
import type { Participant } from "@/domain/models/participant";
import type { User } from "@/domain/models/user";
import { useDemoRole } from "@/components/navigation/use-demo-role";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { formatDateTime, formatRelative } from "@/lib/formatters";

type ChatScreenProps = {
  chats: Chat[];
  activeChat?: Chat;
  messages: ChatMessage[];
  users: User[];
  participants: Participant[];
};

export function ChatScreen({
  chats,
  activeChat,
  messages,
  users,
  participants,
}: ChatScreenProps) {
  const { withRole } = useDemoRole();
  const userById = new Map(users.map((user) => [user.id, user]));
  const participantById = new Map(participants.map((participant) => [participant.id, participant]));

  return (
    <div>
      <PageHeader
        title="Чат"
        description="Общий чат, прямые сообщения и обсуждения конкретных кейсов."
      />
      <div className="grid gap-5 xl:grid-cols-[0.38fr_0.62fr]">
        <Card>
          <CardHeader>
            <CardTitle>Диалоги</CardTitle>
            <CardDescription>Сначала свежие рабочие обсуждения.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {chats.map((chat) => (
              <button
                key={chat.id}
                className="rounded-lg border p-4 text-left transition-colors hover:bg-muted/40"
                type="button"
              >
                <p className="font-medium">{chat.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {chat.type === "case" ? "Кейс участника" : "Рабочий чат"} ·{" "}
                  {formatRelative(chat.lastMessageAt)}
                </p>
              </button>
            ))}
          </CardContent>
        </Card>
        <Card className="min-h-[620px]">
          <CardHeader>
            <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
              <div>
                <CardTitle>{activeChat?.title ?? "Нет выбранного чата"}</CardTitle>
                <CardDescription>
                  {activeChat?.participantId
                    ? participantById.get(activeChat.participantId)?.fullName
                    : "Внутренние сообщения команды"}
                </CardDescription>
              </div>
              {activeChat?.participantId ? (
                <Button asChild variant="outline">
                  <Link href={withRole(`/participants/${activeChat.participantId}`)}>
                    Открыть кейс
                  </Link>
                </Button>
              ) : null}
            </div>
          </CardHeader>
          <CardContent className="flex min-h-[500px] flex-col gap-4">
            <div className="flex flex-1 flex-col gap-3 rounded-lg border bg-background p-4">
              {messages.map((message) => {
                const author = userById.get(message.authorId);

                return (
                  <div key={message.id} className="max-w-[82%] rounded-lg border bg-card p-3">
                    <p className="text-sm font-medium">{author?.fullName ?? "Система"}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {message.body}
                    </p>
                    <p className="mt-2 text-xs text-muted-foreground">
                      {formatDateTime(message.createdAt)}
                    </p>
                  </div>
                );
              })}
            </div>
            <form className="flex gap-2">
              <Input placeholder="Написать сообщение" disabled />
              <Button disabled>Отправить</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
