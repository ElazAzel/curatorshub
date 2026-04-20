import type { Role } from "@/domain/models/common";
import type { Participant } from "@/domain/models/participant";
import type { User } from "@/domain/models/user";

export function canAccessTeam(role: Role) {
  return role === "supervisor";
}

export function canViewParticipant(user: User, participant: Participant) {
  return user.role === "supervisor" || participant.curatorId === user.id;
}

export function canMutateParticipant(user: User, participant: Participant) {
  return user.role === "supervisor" || participant.curatorId === user.id;
}

export function canReviewReports(role: Role) {
  return role === "supervisor";
}
