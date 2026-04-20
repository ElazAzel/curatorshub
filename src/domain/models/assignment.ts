export type AssignmentStatus =
  | "awaiting_review"
  | "approved"
  | "needs_revision"
  | "overdue"
  | "escalated";

export type Assignment = {
  id: string;
  participantId: string;
  cohortId: string;
  title: string;
  module: string;
  lesson: string;
  status: AssignmentStatus;
  dueAt: string;
  submittedAt?: string;
};

export type AssignmentReview = {
  id: string;
  assignmentId: string;
  reviewerId: string;
  decision: "approve" | "revision" | "escalate";
  comment?: string;
  createdAt: string;
};
