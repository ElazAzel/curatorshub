import type { ParticipantProfile } from "@/domain/models/participant";
import type { User } from "@/domain/models/user";
import type { Cohort } from "@/domain/models/cohort";
import { canViewParticipant } from "@/domain/permissions";
import { getOperationsRepository } from "@/server/repositories/provider";

export async function getParticipantsWorkspace(user: User) {
  const repository = getOperationsRepository();
  const [participants, cohorts, users] = await Promise.all([
    repository.listParticipants(),
    repository.listCohorts(),
    repository.listUsers(),
  ]);

  return {
    participants:
      user.role === "supervisor"
        ? participants
        : participants.filter((participant) => participant.curatorId === user.id),
    cohorts,
    users,
  };
}

export async function getParticipantProfileWorkspace(
  user: User,
  participantId: string,
): Promise<{
  profile: ParticipantProfile | null;
  cohorts: Cohort[];
  users: User[];
  canAccess: boolean;
}> {
  const repository = getOperationsRepository();
  const [profile, cohorts, users] = await Promise.all([
    repository.getParticipantProfile(participantId),
    repository.listCohorts(),
    repository.listUsers(),
  ]);

  const canAccess = profile ? canViewParticipant(user, profile.participant) : false;

  return {
    profile,
    cohorts,
    users,
    canAccess,
  };
}
