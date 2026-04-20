"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import type { Role } from "@/domain/models/common";
import { roleLabels } from "@/domain/labels";
import type { User } from "@/domain/models/user";
import { cn } from "@/lib/cn";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { navItems } from "@/components/navigation/nav-config";

type RoleAwareSidebarProps = {
  role: Role;
  users: User[];
  withRole: (href: string) => string;
};

function initials(name: string) {
  return name
    .split(" ")
    .map((item) => item[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function RoleAwareSidebar({ role, users, withRole }: RoleAwareSidebarProps) {
  const pathname = usePathname();
  const user = users.find((item) => item.role === role) ?? users[0];
  const visibleItems = navItems.filter((item) => item.roles.includes(role));

  return (
    <aside className="hidden min-h-dvh w-72 shrink-0 border-r bg-card lg:flex lg:flex-col">
      <div className="flex h-20 items-center gap-3 border-b px-5">
        <div className="flex size-11 items-center justify-center rounded-lg bg-primary text-sm font-bold text-primary-foreground">
          CH
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold">CuratorsHub</p>
          <p className="truncate text-xs text-muted-foreground">
            Операционный workspace
          </p>
        </div>
      </div>
      <nav className="flex flex-1 flex-col gap-1 p-4">
        {visibleItems.map((item) => {
          const Icon = item.icon;
          const active =
            pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));

          return (
            <Button
              key={item.href}
              asChild
              variant={active ? "secondary" : "ghost"}
              className={cn("justify-start", active && "font-semibold")}
            >
              <Link href={withRole(item.href)}>
                <Icon data-icon="inline-start" />
                {item.label}
              </Link>
            </Button>
          );
        })}
      </nav>
      <div className="border-t p-4">
        <div className="flex items-center gap-3 rounded-lg bg-secondary p-3">
          <Avatar>
            <AvatarFallback>{initials(user.fullName)}</AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">{user.fullName}</p>
            <p className="text-xs text-muted-foreground">{roleLabels[role]}</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
