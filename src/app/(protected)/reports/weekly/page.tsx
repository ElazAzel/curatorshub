import { getDemoUser } from "@/server/auth/session";
import { getWeeklyReportDraft } from "@/server/services/report-service";
import { WeeklyReportForm } from "@/components/reports/weekly-report-form";

export default async function WeeklyReportPage() {
  const curator = getDemoUser("curator");
  const workspace = await getWeeklyReportDraft(curator);
  const cohort = workspace.cohorts[0];

  return (
    <WeeklyReportForm
      curator={curator}
      cohort={cohort}
      metricsSnapshot={workspace.metricsSnapshot}
    />
  );
}
