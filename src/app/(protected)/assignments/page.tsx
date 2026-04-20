import { getDemoUser } from "@/server/auth/session";
import { getAssignmentsWorkspace } from "@/server/services/assignment-service";
import { AssignmentsScreen } from "@/components/assignments/assignments-screen";

export default async function AssignmentsPage() {
  const workspace = await getAssignmentsWorkspace(getDemoUser("supervisor"));

  return <AssignmentsScreen {...workspace} />;
}
