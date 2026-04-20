export type CohortStatus = "active" | "upcoming" | "completed";

export type Cohort = {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  participantCount: number;
  status: CohortStatus;
};
