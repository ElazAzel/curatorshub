import type { Assignment } from "@/domain/models/assignment";
import type { Participant, Escalation, ContactLog } from "@/domain/models/participant";

export function completionRate(participants: Participant[]) {
  if (participants.length === 0) {
    return 0;
  }

  const completed = participants.filter(
    (participant) => participant.status === "completed",
  ).length;

  return Math.round((completed / participants.length) * 100);
}

export function overdueRate(assignments: Assignment[]) {
  if (assignments.length === 0) {
    return 0;
  }

  const overdue = assignments.filter(
    (assignment) => assignment.status === "overdue",
  ).length;

  return Math.round((overdue / assignments.length) * 100);
}

export function redZoneCount(participants: Participant[]) {
  return participants.filter(
    (participant) =>
      participant.status === "red_zone" || participant.riskLevel === "critical",
  ).length;
}

export function activeEscalationCount(escalations: Escalation[]) {
  return escalations.filter((escalation) => escalation.status !== "resolved").length;
}

export function contactsThisWeek(contactLogs: ContactLog[]) {
  const now = Date.now();
  const weekMs = 7 * 24 * 60 * 60 * 1000;

  return contactLogs.filter(
    (log) => now - new Date(log.createdAt).getTime() <= weekMs,
  ).length;
}
