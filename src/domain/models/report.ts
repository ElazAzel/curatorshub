export type ReportStatus = "draft" | "submitted" | "reviewed";

export type ReportMetricsSnapshot = {
  assignedParticipants: number;
  attentionNeeded: number;
  overdueAssignments: number;
  openEscalations: number;
  contactsThisWeek: number;
};

export type WeeklyReport = {
  id: string;
  curatorId: string;
  cohortId: string;
  weekStart: string;
  metricsSnapshot: ReportMetricsSnapshot;
  insights: string;
  blockers: string;
  comments: string;
  status: ReportStatus;
  createdAt: string;
  submittedAt?: string;
};

export type FinalReport = {
  id: string;
  curatorId: string;
  cohortId: string;
  periodStart: string;
  periodEnd: string;
  metricsSnapshot: ReportMetricsSnapshot;
  conclusions: string;
  status: ReportStatus;
  createdAt: string;
  submittedAt?: string;
};
