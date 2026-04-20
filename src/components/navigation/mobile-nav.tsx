"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import type { Role } from "@/domain/models/common";
import { cn } from "@/lib/cn";
import { navItems } from "@/components/navigation/nav-config";

type MobileNavProps = {
  role: Role;
  withRole: (href: string) => string;
};

export function MobileNav({ role, withRole }: MobileNavProps) {
  const pathname = usePathname();
  const visibleItems = navItems
    .filter((item) => item.roles.includes(role))
    .filter((item) =>
      ["/dashboard", "/participants", "/assignments", "/reports", "/chat"].includes(
        item.href,
      ),
    );

  return (
    <nav className="safe-bottom fixed inset-x-0 bottom-0 border-t bg-card/95 px-2 py-2 backdrop-blur lg:hidden">
      <div className="grid grid-cols-5 gap-1">
        {visibleItems.map((item) => {
          const Icon = item.icon;
          const active =
            pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));

          return (
            <Link
              key={item.href}
              href={withRole(item.href)}
              className={cn(
                "flex min-h-12 flex-col items-center justify-center gap-1 rounded-lg text-[11px] text-muted-foreground",
                active && "bg-secondary font-medium text-foreground",
              )}
            >
              <Icon className="size-4" aria-hidden="true" />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
