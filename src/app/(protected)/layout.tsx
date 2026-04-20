import type { ReactNode } from "react";

import { AppShell } from "@/components/layout/app-shell";
import { demoUserIds } from "@/mocks/seed";
import { getOperationsRepository } from "@/server/repositories/provider";

export default async function ProtectedLayout({
  children,
}: {
  children: ReactNode;
}) {
  const repository = getOperationsRepository();
  const [users, curatorNotifications, supervisorNotifications] = await Promise.all([
    repository.listUsers(),
    repository.listNotifications(demoUserIds.curatorA),
    repository.listNotifications(demoUserIds.supervisor),
  ]);

  return (
    <AppShell
      users={users}
      notifications={[...curatorNotifications, ...supervisorNotifications]}
    >
      {children}
    </AppShell>
  );
}
