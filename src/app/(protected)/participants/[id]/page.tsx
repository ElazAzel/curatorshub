import { notFound } from "next/navigation";

import { getDemoUser } from "@/server/auth/session";
import { getParticipantProfileWorkspace } from "@/server/services/participant-service";
import { ParticipantProfileScreen } from "@/components/participants/participant-profile-screen";

export default async function ParticipantProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const workspace = await getParticipantProfileWorkspace(getDemoUser("supervisor"), id);

  if (!workspace.profile) {
    notFound();
  }

  return (
    <ParticipantProfileScreen
      profile={workspace.profile}
      cohorts={workspace.cohorts}
      users={workspace.users}
    />
  );
}
