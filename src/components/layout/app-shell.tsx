"use client";

import type { ReactNode } from "react";

import type { Notification } from "@/domain/models/chat";
import type { User } from "@/domain/models/user";
import { MobileNav } from "@/components/navigation/mobile-nav";
import { RoleAwareSidebar } from "@/components/navigation/role-aware-sidebar";
import { Topbar } from "@/components/navigation/topbar";
import { useDemoRole } from "@/components/navigation/use-demo-role";

type AppShellProps = {
  children: ReactNode;
  users: User[];
  notifications: Notification[];
};

export function AppShell({ children, users, notifications }: AppShellProps) {
  const { role, setRole, withRole } = useDemoRole();
  const currentUser = users.find((user) => user.role === role) ?? users[0];
  const unreadCount = notifications.filter(
    (notification) => notification.userId === currentUser.id && !notification.readAt,
  ).length;

  return (
    <div className="min-h-dvh bg-background">
      <div className="flex min-h-dvh">
        <RoleAwareSidebar role={role} users={users} withRole={withRole} />
        <div className="flex min-h-dvh min-w-0 flex-1 flex-col">
          <Topbar
            role={role}
            setRole={setRole}
            withRole={withRole}
            unreadCount={unreadCount}
          />
          <main className="flex-1 px-4 py-5 pb-24 lg:px-8 lg:py-8">
            {children}
          </main>
        </div>
      </div>
      <MobileNav role={role} withRole={withRole} />
    </div>
  );
}
