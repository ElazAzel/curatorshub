import { getDemoUser } from "@/server/auth/session";
import { getParticipantsWorkspace } from "@/server/services/participant-service";
import { ParticipantsListScreen } from "@/components/participants/participants-list-screen";

export default async function ParticipantsPage() {
  const workspace = await getParticipantsWorkspace(getDemoUser("supervisor"));

  return <ParticipantsListScreen {...workspace} />;
}
