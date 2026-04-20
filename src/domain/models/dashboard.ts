import type { MetricCardModel } from "@/domain/models/common";
import type { Assignment } from "@/domain/models/assignment";
import type { Chat, ChatMessage } from "@/domain/models/chat";
import type { Cohort } from "@/domain/models/cohort";
import type { Participant, Escalation } from "@/domain/models/participant";
import type { User } from "@/domain/models/user";

export type CuratorDashboard = {
  metrics: MetricCardModel[];
  attentionParticipants: Participant[];
  overdueAssignments: Assignment[];
  openEscalations: Escalation[];
  todayTasks: string[];
  recentChat: Array<{
    chat: Chat;
    message: ChatMessage;
  }>;
};

export type CohortHealth = {
  cohort: Cohort;
  completionRate: number;
  overdueRate: number;
  redZoneCount: number;
};

export type CuratorLoad = {
  curator: User;
  assignedCount: number;
  redZoneCount: number;
  averageResponseHours: number;
  openEscalations: number;
};

export type SupervisorDashboard = {
  metrics: MetricCardModel[];
  cohortHealth: CohortHealth[];
  curatorLoads: CuratorLoad[];
  redZoneParticipants: Participant[];
  openEscalations: Escalation[];
};
