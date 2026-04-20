import type { User } from "@/domain/models/user";
import type { CuratorProfile } from "@/domain/models/user";
import type { Participant } from "@/domain/models/participant";
import type { WeeklyReport } from "@/domain/models/report";
import { getOperationsRepository } from "@/server/repositories/provider";

export async function getTeamWorkspace() {
  const repository = getOperationsRepository();
  const [users, profiles, participants, weeklyReports] = await Promise.all([
    repository.listUsers(),
    repository.listCuratorProfiles(),
    repository.listParticipants(),
    repository.listWeeklyReports(),
  ]);

  return {
    curators: users.filter((user) => user.role === "curator"),
    profiles,
    participants,
    weeklyReports,
  };
}

export async function getCuratorWorkspace(curatorId: string): Promise<{
  curator: User | null;
  profile: CuratorProfile | undefined;
  participants: Participant[];
  weeklyReports: WeeklyReport[];
}> {
  const workspace = await getTeamWorkspace();
  const curator = workspace.curators.find((user) => user.id === curatorId) ?? null;

  return {
    curator,
    profile: workspace.profiles.find((profile) => profile.userId === curatorId),
    participants: workspace.participants.filter(
      (participant) => participant.curatorId === curatorId,
    ),
    weeklyReports: workspace.weeklyReports.filter(
      (report) => report.curatorId === curatorId,
    ),
  };
}
