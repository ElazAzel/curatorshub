export type ParticipantStatus =
  | "active"
  | "needs_attention"
  | "paused"
  | "red_zone"
  | "completed"
  | "dropped";

export type RiskLevel = "low" | "medium" | "high" | "critical";

export type Participant = {
  id: string;
  fullName: string;
  email?: string;
  phone?: string;
  telegram?: string;
  cohortId: string;
  curatorId: string;
  status: ParticipantStatus;
  riskLevel: RiskLevel;
  currentModule: string;
  currentLesson: string;
  progressPercent: number;
  lastContactAt?: string;
  nextStepId?: string;
  deadlineAt?: string;
};

export type RiskFlag = {
  id: string;
  participantId: string;
  type: "homework" | "attendance" | "communication" | "payment" | "motivation";
  severity: RiskLevel;
  reason: string;
  createdBy: string;
  resolvedAt?: string;
  createdAt: string;
};

export type ContactLog = {
  id: string;
  participantId: string;
  curatorId: string;
  channel: "call" | "email" | "telegram" | "chat" | "other";
  summary: string;
  outcome: string;
  createdAt: string;
};

export type ActionLog = {
  id: string;
  actorId: string;
  entityType:
    | "participant"
    | "assignment"
    | "escalation"
    | "weekly_report"
    | "final_report";
  entityId: string;
  action: string;
  before?: string;
  after?: string;
  createdAt: string;
};

export type Comment = {
  id: string;
  participantId: string;
  authorId: string;
  body: string;
  visibility: "internal" | "supervisor";
  createdAt: string;
};

export type NextStep = {
  id: string;
  participantId: string;
  ownerId: string;
  title: string;
  dueAt: string;
  status: "open" | "done" | "overdue";
  createdAt: string;
  completedAt?: string;
};

export type Escalation = {
  id: string;
  participantId: string;
  createdBy: string;
  assignedTo?: string;
  reason: string;
  severity: "medium" | "high" | "critical";
  status: "open" | "in_progress" | "resolved";
  createdAt: string;
  resolvedAt?: string;
};

export type ParticipantHistoryItem = {
  id: string;
  type: "contact" | "action" | "comment" | "risk" | "escalation";
  title: string;
  body: string;
  authorId?: string;
  createdAt: string;
};

export type ParticipantProfile = {
  participant: Participant;
  riskFlags: RiskFlag[];
  contactLogs: ContactLog[];
  actionLogs: ActionLog[];
  comments: Comment[];
  nextStep?: NextStep;
  escalations: Escalation[];
  history: ParticipantHistoryItem[];
};
