import type { AssignmentStatus } from "@/domain/models/assignment";
import {
  assignmentStatusLabels,
  participantStatusLabels,
  reportStatusLabels,
  riskLabels,
} from "@/domain/labels";
import type { ParticipantStatus, RiskLevel } from "@/domain/models/participant";
import type { ReportStatus } from "@/domain/models/report";
import { Badge } from "@/components/ui/badge";

export function ParticipantStatusBadge({ status }: { status: ParticipantStatus }) {
  const variant =
    status === "red_zone" || status === "dropped"
      ? "danger"
      : status === "needs_attention" || status === "paused"
        ? "warning"
        : status === "completed"
          ? "success"
          : "secondary";

  return <Badge variant={variant}>{participantStatusLabels[status]}</Badge>;
}

export function RiskBadge({ risk }: { risk: RiskLevel }) {
  const variant =
    risk === "critical" ? "danger" : risk === "high" ? "warning" : risk === "medium" ? "info" : "secondary";

  return <Badge variant={variant}>{riskLabels[risk]}</Badge>;
}

export function AssignmentStatusBadge({ status }: { status: AssignmentStatus }) {
  const variant =
    status === "overdue" || status === "escalated"
      ? "danger"
      : status === "awaiting_review" || status === "needs_revision"
        ? "warning"
        : "success";

  return <Badge variant={variant}>{assignmentStatusLabels[status]}</Badge>;
}

export function ReportStatusBadge({ status }: { status: ReportStatus }) {
  const variant =
    status === "reviewed" ? "success" : status === "submitted" ? "info" : "warning";

  return <Badge variant={variant}>{reportStatusLabels[status]}</Badge>;
}
