import type { AssignmentReview } from "@/domain/models/assignment";
import type {
  ActionLog,
  ContactLog,
  Escalation,
  NextStep,
  ParticipantHistoryItem,
  ParticipantProfile,
  ParticipantStatus,
} from "@/domain/models/participant";
import type { WeeklyReport } from "@/domain/models/report";
import type {
  ContactLogWrite,
  EscalationWrite,
  NextStepWrite,
  OperationsRepository,
} from "@/server/repositories/interfaces/operations";
import { mockDb } from "@/mocks/seed";

function createId() {
  return crypto.randomUUID();
}

function nowIso() {
  return new Date().toISOString();
}

function addActionLog(input: Omit<ActionLog, "id" | "createdAt">) {
  mockDb.actionLogs.unshift({
    id: createId(),
    createdAt: nowIso(),
    ...input,
  });
}

function buildHistory(participantId: string): ParticipantHistoryItem[] {
  const contacts = mockDb.contactLogs
    .filter((log) => log.participantId === participantId)
    .map<ParticipantHistoryItem>((log) => ({
      id: log.id,
      type: "contact",
      title: "Контакт",
      body: `${log.summary} Итог: ${log.outcome}`,
      authorId: log.curatorId,
      createdAt: log.createdAt,
    }));

  const actions = mockDb.actionLogs
    .filter((log) => log.entityId === participantId)
    .map<ParticipantHistoryItem>((log) => ({
      id: log.id,
      type: "action",
      title: "Действие",
      body: `${log.action}: ${log.before ?? ""} → ${log.after ?? ""}`,
      authorId: log.actorId,
      createdAt: log.createdAt,
    }));

  const comments = mockDb.comments
    .filter((comment) => comment.participantId === participantId)
    .map<ParticipantHistoryItem>((comment) => ({
      id: comment.id,
      type: "comment",
      title: "Комментарий",
      body: comment.body,
      authorId: comment.authorId,
      createdAt: comment.createdAt,
    }));

  const risks = mockDb.riskFlags
    .filter((risk) => risk.participantId === participantId)
    .map<ParticipantHistoryItem>((risk) => ({
      id: risk.id,
      type: "risk",
      title: "Риск",
      body: risk.reason,
      authorId: risk.createdBy,
      createdAt: risk.createdAt,
    }));

  const escalations = mockDb.escalations
    .filter((escalation) => escalation.participantId === participantId)
    .map<ParticipantHistoryItem>((escalation) => ({
      id: escalation.id,
      type: "escalation",
      title: "Эскалация",
      body: escalation.reason,
      authorId: escalation.createdBy,
      createdAt: escalation.createdAt,
    }));

  return [...contacts, ...actions, ...comments, ...risks, ...escalations].toSorted(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
}

export const mockOperationsRepository: OperationsRepository = {
  async listUsers() {
    return mockDb.users;
  },

  async listCuratorProfiles() {
    return mockDb.profiles;
  },

  async listCohorts() {
    return mockDb.cohorts;
  },

  async listParticipants() {
    return mockDb.participants;
  },

  async getParticipantProfile(participantId: string): Promise<ParticipantProfile | null> {
    const participant = mockDb.participants.find((item) => item.id === participantId);

    if (!participant) {
      return null;
    }

    return {
      participant,
      riskFlags: mockDb.riskFlags.filter((risk) => risk.participantId === participantId),
      contactLogs: mockDb.contactLogs.filter((log) => log.participantId === participantId),
      actionLogs: mockDb.actionLogs.filter((log) => log.entityId === participantId),
      comments: mockDb.comments.filter((comment) => comment.participantId === participantId),
      nextStep: mockDb.nextSteps.find((step) => step.id === participant.nextStepId),
      escalations: mockDb.escalations.filter(
        (escalation) => escalation.participantId === participantId,
      ),
      history: buildHistory(participantId),
    };
  },

  async addContactLog(actorId: string, input: ContactLogWrite): Promise<ContactLog> {
    const contactLog: ContactLog = {
      id: createId(),
      curatorId: actorId,
      createdAt: nowIso(),
      ...input,
    };

    mockDb.contactLogs.unshift(contactLog);
    addActionLog({
      actorId,
      entityType: "participant",
      entityId: input.participantId,
      action: "contact_added",
      after: input.channel,
    });

    return contactLog;
  },

  async updateNextStep(actorId: string, input: NextStepWrite): Promise<NextStep> {
    const nextStep: NextStep = {
      id: createId(),
      ownerId: actorId,
      status: "open",
      createdAt: nowIso(),
      ...input,
    };

    mockDb.nextSteps.unshift(nextStep);

    const participant = mockDb.participants.find(
      (item) => item.id === input.participantId,
    );

    if (participant) {
      participant.nextStepId = nextStep.id;
    }

    addActionLog({
      actorId,
      entityType: "participant",
      entityId: input.participantId,
      action: "next_step_updated",
      after: input.title,
    });

    return nextStep;
  },

  async updateParticipantStatus(
    actorId: string,
    participantId: string,
    status: ParticipantStatus,
  ) {
    const participant = mockDb.participants.find((item) => item.id === participantId);

    if (!participant) {
      throw new Error("Participant not found");
    }

    const before = participant.status;
    participant.status = status;

    addActionLog({
      actorId,
      entityType: "participant",
      entityId: participantId,
      action: "status_update",
      before,
      after: status,
    });

    return participant;
  },

  async createEscalation(
    actorId: string,
    input: EscalationWrite,
  ): Promise<Escalation> {
    const escalation: Escalation = {
      id: createId(),
      createdBy: actorId,
      assignedTo: "10000000-0000-4000-8000-000000000010",
      status: "open",
      createdAt: nowIso(),
      ...input,
    };

    mockDb.escalations.unshift(escalation);

    addActionLog({
      actorId,
      entityType: "escalation",
      entityId: escalation.id,
      action: "created",
      after: input.severity,
    });

    return escalation;
  },

  async listAssignments() {
    return mockDb.assignments;
  },

  async addAssignmentReview(
    actorId: string,
    input: Omit<AssignmentReview, "id" | "reviewerId" | "createdAt">,
  ): Promise<AssignmentReview> {
    const review: AssignmentReview = {
      id: createId(),
      reviewerId: actorId,
      createdAt: nowIso(),
      ...input,
    };

    mockDb.assignmentReviews.unshift(review);
    addActionLog({
      actorId,
      entityType: "assignment",
      entityId: input.assignmentId,
      action: "review_added",
      after: input.decision,
    });

    return review;
  },

  async listWeeklyReports() {
    return mockDb.weeklyReports;
  },

  async listFinalReports() {
    return mockDb.finalReports;
  },

  async saveWeeklyReport(
    report: Omit<WeeklyReport, "id" | "createdAt" | "status">,
  ): Promise<WeeklyReport> {
    const weeklyReport: WeeklyReport = {
      id: createId(),
      createdAt: nowIso(),
      status: "submitted",
      ...report,
    };

    mockDb.weeklyReports.unshift(weeklyReport);

    return weeklyReport;
  },

  async listChats() {
    return mockDb.chats;
  },

  async listMessages(chatId: string) {
    return mockDb.chatMessages.filter((message) => message.chatId === chatId);
  },

  async listNotifications(userId: string) {
    return mockDb.notifications.filter((notification) => notification.userId === userId);
  },
};
