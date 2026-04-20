import type { User } from "@/domain/models/user";
import { getOperationsRepository } from "@/server/repositories/provider";

export async function getChatWorkspace(user: User) {
  const repository = getOperationsRepository();
  const [chats, users, participants] = await Promise.all([
    repository.listChats(),
    repository.listUsers(),
    repository.listParticipants(),
  ]);
  const visibleChats = chats.filter(
    (chat) => user.role === "supervisor" || chat.memberIds.includes(user.id),
  );
  const activeChat = visibleChats[0];
  const messages = activeChat ? await repository.listMessages(activeChat.id) : [];

  return {
    chats: visibleChats,
    activeChat,
    messages,
    users,
    participants,
  };
}
