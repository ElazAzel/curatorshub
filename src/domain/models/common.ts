export type Role = "curator" | "supervisor";

export type EntityRef = {
  type:
    | "participant"
    | "assignment"
    | "escalation"
    | "weekly_report"
    | "final_report"
    | "chat";
  id: string;
};

export type MetricTone = "neutral" | "success" | "warning" | "danger" | "info";

export type MetricCardModel = {
  label: string;
  value: string;
  helper: string;
  tone: MetricTone;
};

export type SourceOfTruth = "supabase" | "google_sheets" | "computed" | "mock";
