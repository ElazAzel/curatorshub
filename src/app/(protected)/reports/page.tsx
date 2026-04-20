import { getDemoUser } from "@/server/auth/session";
import { getReportsWorkspace } from "@/server/services/report-service";
import { ReportsScreen } from "@/components/reports/reports-screen";

export default async function ReportsPage() {
  const workspace = await getReportsWorkspace(getDemoUser("supervisor"));

  return <ReportsScreen {...workspace} />;
}
