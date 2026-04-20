import type { AssignmentStatus } from "@/domain/models/assignment";
import type { Role } from "@/domain/models/common";
import type { ParticipantStatus, RiskLevel } from "@/domain/models/participant";
import type { ReportStatus } from "@/domain/models/report";

export const roleLabels: Record<Role, string> = {
  curator: "Куратор",
  supervisor: "Супервизор",
};

export const participantStatusLabels: Record<ParticipantStatus, string> = {
  active: "Активен",
  needs_attention: "Нужно внимание",
  paused: "Пауза",
  red_zone: "Красная зона",
  completed: "Завершил",
  dropped: "Выбыл",
};

export const riskLabels: Record<RiskLevel, string> = {
  low: "Низкий",
  medium: "Средний",
  high: "Высокий",
  critical: "Критический",
};

export const assignmentStatusLabels: Record<AssignmentStatus, string> = {
  awaiting_review: "Ждет проверки",
  approved: "Принято",
  needs_revision: "На доработку",
  overdue: "Просрочено",
  escalated: "Эскалировано",
};

export const reportStatusLabels: Record<ReportStatus, string> = {
  draft: "Черновик",
  submitted: "Отправлен",
  reviewed: "Проверен",
};
