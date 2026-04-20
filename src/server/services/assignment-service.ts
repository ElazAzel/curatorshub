import type { User } from "@/domain/models/user";
import { getOperationsRepository } from "@/server/repositories/provider";

export async function getAssignmentsWorkspace(user: User) {
  const repository = getOperationsRepository();
  const [assignments, participants, cohorts] = await Promise.all([
    repository.listAssignments(),
    repository.listParticipants(),
    repository.listCohorts(),
  ]);
  const visibleParticipants =
    user.role === "supervisor"
      ? participants
      : participants.filter((participant) => participant.curatorId === user.id);
  const visibleParticipantIds = new Set(
    visibleParticipants.map((participant) => participant.id),
  );

  return {
    assignments: assignments.filter((assignment) =>
      visibleParticipantIds.has(assignment.participantId),
    ),
    participants: visibleParticipants,
    cohorts,
  };
}
