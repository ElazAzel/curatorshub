import type { Assignment, AssignmentReview } from "@/domain/models/assignment";
import type { Chat, ChatMessage, Notification } from "@/domain/models/chat";
import type { Cohort } from "@/domain/models/cohort";
import type {
  ContactLog,
  Escalation,
  NextStep,
  Participant,
  ParticipantProfile,
  ParticipantStatus,
} from "@/domain/models/participant";
import type { FinalReport, WeeklyReport } from "@/domain/models/report";
import type { CuratorProfile, User } from "@/domain/models/user";

export type ContactLogWrite = Omit<ContactLog, "id" | "curatorId" | "createdAt">;
export type NextStepWrite = Omit<NextStep, "id" | "ownerId" | "status" | "createdAt">;
export type EscalationWrite = Omit<
  Escalation,
  "id" | "createdBy" | "assignedTo" | "status" | "createdAt" | "resolvedAt"
>;

export type ParticipantsRepository = {
  listParticipants: () => Promise<Participant[]>;
  getParticipantProfile: (participantId: string) => Promise<ParticipantProfile | null>;
  addContactLog: (
    actorId: string,
    input: ContactLogWrite,
  ) => Promise<ContactLog>;
  updateNextStep: (
    actorId: string,
    input: NextStepWrite,
  ) => Promise<NextStep>;
  updateParticipantStatus: (
    actorId: string,
    participantId: string,
    status: ParticipantStatus,
  ) => Promise<Participant>;
  createEscalation: (
    actorId: string,
    input: EscalationWrite,
  ) => Promise<Escalation>;
};

export type AssignmentsRepository = {
  listAssignments: () => Promise<Assignment[]>;
  addAssignmentReview: (
    actorId: string,
    input: Omit<AssignmentReview, "id" | "reviewerId" | "createdAt">,
  ) => Promise<AssignmentReview>;
};

export type ReportsRepository = {
  listWeeklyReports: () => Promise<WeeklyReport[]>;
  listFinalReports: () => Promise<FinalReport[]>;
  saveWeeklyReport: (
    report: Omit<WeeklyReport, "id" | "createdAt" | "status">,
  ) => Promise<WeeklyReport>;
};

export type TeamRepository = {
  listUsers: () => Promise<User[]>;
  listCuratorProfiles: () => Promise<CuratorProfile[]>;
  listCohorts: () => Promise<Cohort[]>;
};

export type ChatRepository = {
  listChats: () => Promise<Chat[]>;
  listMessages: (chatId: string) => Promise<ChatMessage[]>;
  listNotifications: (userId: string) => Promise<Notification[]>;
};

export type OperationsRepository = ParticipantsRepository &
  AssignmentsRepository &
  ReportsRepository &
  TeamRepository &
  ChatRepository;
