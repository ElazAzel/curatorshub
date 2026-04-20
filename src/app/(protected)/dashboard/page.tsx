import { getDemoUser } from "@/server/auth/session";
import {
  getCuratorDashboard,
  getSupervisorDashboard,
} from "@/server/services/dashboard-service";
import { DashboardScreen } from "@/components/dashboard/dashboard-screen";

export default async function DashboardPage() {
  const curator = getDemoUser("curator");
  const [curatorDashboard, supervisorDashboard] = await Promise.all([
    getCuratorDashboard(curator),
    getSupervisorDashboard(),
  ]);

  return (
    <DashboardScreen
      curatorDashboard={curatorDashboard}
      supervisorDashboard={supervisorDashboard}
    />
  );
}
