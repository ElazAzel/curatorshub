import type { User } from "@/domain/models/user";
import { getOperationsRepository } from "@/server/repositories/provider";

export async function getReportsWorkspace(user: User) {
  const repository = getOperationsRepository();
  const [weeklyReports, finalReports, participants, cohorts, users] =
    await Promise.all([
      repository.listWeeklyReports(),
      repository.listFinalReports(),
      repository.listParticipants(),
      repository.listCohorts(),
      repository.listUsers(),
    ]);

  const visibleWeeklyReports =
    user.role === "supervisor"
      ? weeklyReports
      : weeklyReports.filter((report) => report.curatorId === user.id);
  const visibleFinalReports =
    user.role === "supervisor"
      ? finalReports
      : finalReports.filter((report) => report.curatorId === user.id);
  const scopedParticipants =
    user.role === "supervisor"
      ? participants
      : participants.filter((participant) => participant.curatorId === user.id);

  return {
    weeklyReports: visibleWeeklyReports,
    finalReports: visibleFinalReports,
    participants: scopedParticipants,
    cohorts,
    users,
  };
}

export async function getWeeklyReportDraft(user: User) {
  const workspace = await getReportsWorkspace(user);
  const attentionNeeded = workspace.participants.filter(
    (participant) =>
      participant.status === "needs_attention" || participant.status === "red_zone",
  ).length;

  return {
    ...workspace,
    metricsSnapshot: {
      assignedParticipants: workspace.participants.length,
      attentionNeeded,
      overdueAssignments: 3,
      openEscalations: 2,
      contactsThisWeek: 38,
    },
  };
}
