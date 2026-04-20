"use client";

import Link from "next/link";
import { Bell, Search } from "lucide-react";

import type { Role } from "@/domain/models/common";
import { roleLabels } from "@/domain/labels";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type TopbarProps = {
  role: Role;
  setRole: (role: Role) => void;
  withRole: (href: string) => string;
  unreadCount: number;
};

export function Topbar({ role, setRole, withRole, unreadCount }: TopbarProps) {
  return (
    <header className="sticky top-0 z-20 flex min-h-20 items-center justify-between gap-3 border-b bg-background/90 px-4 backdrop-blur lg:px-8">
      <div className="min-w-0">
        <p className="text-xs font-medium uppercase text-muted-foreground">
          {roleLabels[role]}
        </p>
        <h1 className="truncate text-lg font-semibold lg:text-xl">
          Операционный центр
        </h1>
      </div>
      <div className="hidden min-w-80 items-center gap-2 rounded-lg border bg-card px-3 md:flex">
        <Search className="size-4 text-muted-foreground" aria-hidden="true" />
        <Input
          aria-label="Быстрый поиск"
          placeholder="Поиск участника, куратора, кейса"
          className="border-0 bg-transparent px-0 focus-visible:ring-0"
        />
      </div>
      <div className="flex items-center gap-2">
        <div className="hidden rounded-lg border bg-card p-1 sm:flex">
          <Button
            variant={role === "curator" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setRole("curator")}
          >
            Куратор
          </Button>
          <Button
            variant={role === "supervisor" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setRole("supervisor")}
          >
            Супервизор
          </Button>
        </div>
        <Button asChild variant="outline" size="icon" aria-label="Уведомления">
          <Link href={withRole("/settings")}>
            <Bell data-icon="inline-start" />
            {unreadCount > 0 ? (
              <span className="absolute ml-5 mt-[-24px] rounded-full bg-destructive px-1.5 py-0.5 text-[10px] text-destructive-foreground">
                {unreadCount}
              </span>
            ) : null}
          </Link>
        </Button>
      </div>
    </header>
  );
}
