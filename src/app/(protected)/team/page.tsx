import { getTeamWorkspace } from "@/server/services/team-service";
import { TeamScreen } from "@/components/team/team-screen";

export default async function TeamPage() {
  const workspace = await getTeamWorkspace();

  return <TeamScreen {...workspace} />;
}
