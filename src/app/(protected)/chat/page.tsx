import { getDemoUser } from "@/server/auth/session";
import { getChatWorkspace } from "@/server/services/chat-service";
import { ChatScreen } from "@/components/chat/chat-screen";

export default async function ChatPage() {
  const workspace = await getChatWorkspace(getDemoUser("supervisor"));

  return <ChatScreen {...workspace} />;
}
