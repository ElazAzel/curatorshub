"use client";

import type { CuratorProfile, User } from "@/domain/models/user";
import { roleLabels } from "@/domain/labels";
import { useDemoRole } from "@/components/navigation/use-demo-role";
import { PageHeader } from "@/components/shared/page-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export function ProfileScreen({
  users,
  profiles,
}: {
  users: User[];
  profiles: CuratorProfile[];
}) {
  const { role } = useDemoRole();
  const user = users.find((item) => item.role === role) ?? users[0];
  const profile = profiles.find((item) => item.userId === user.id);

  return (
    <div>
      <PageHeader
        title="Профиль"
        description="Кто вы, когда доступны и как выглядит ваша активность."
      />
      <div className="grid gap-5 xl:grid-cols-[0.65fr_0.35fr]">
        <Card>
          <CardHeader>
            <CardTitle>Данные пользователя</CardTitle>
            <CardDescription>Позже эти поля будут управляться через Supabase.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            <label className="flex flex-col gap-2 text-sm font-medium">
              Имя
              <Input value={user.fullName} readOnly />
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium">
              Роль
              <Input value={roleLabels[user.role]} readOnly />
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium">
              Email
              <Input value={user.email} readOnly />
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium">
              Телефон
              <Input value={profile?.phone ?? "Не указан"} readOnly />
            </label>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Активность</CardTitle>
            <CardDescription>Сводка для рабочего ритма.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3">
            {[
              ["Контакты за неделю", profile?.activityStats.contactsThisWeek ?? 0],
              ["Средний ответ, ч", profile?.activityStats.averageResponseHours ?? 0],
              ["Отчетов сдано", profile?.activityStats.reportsSubmitted ?? 0],
            ].map(([label, value]) => (
              <div key={label} className="flex items-center justify-between rounded-lg border p-3">
                <span className="text-sm text-muted-foreground">{label}</span>
                <span className="text-lg font-semibold tabular-nums">{value}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
