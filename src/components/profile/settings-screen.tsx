"use client";

import type { CuratorProfile, User } from "@/domain/models/user";
import { useDemoRole } from "@/components/navigation/use-demo-role";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export function SettingsScreen({
  users,
  profiles,
}: {
  users: User[];
  profiles: CuratorProfile[];
}) {
  const { role } = useDemoRole();
  const user = users.find((item) => item.role === role) ?? users[0];
  const profile = profiles.find((item) => item.userId === user.id);
  const notificationRows: Array<[string, boolean | undefined]> = [
    ["Сводка дня", profile?.notificationSettings.digest],
    ["Чат", profile?.notificationSettings.chat],
    ["Эскалации", profile?.notificationSettings.escalations],
    ["Отчеты", profile?.notificationSettings.reports],
  ];

  return (
    <div>
      <PageHeader
        title="Настройки"
        description="Рабочие часы, уведомления и персональные предпочтения."
      />
      <div className="grid gap-5 xl:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Рабочие часы</CardTitle>
            <CardDescription>Используются для уведомлений и SLA ответа.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            <label className="flex flex-col gap-2 text-sm font-medium">
              Часовой пояс
              <Input value={profile?.workingHours.timezone ?? "Asia/Qyzylorda"} readOnly />
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium">
              Дни
              <Input value={profile?.workingHours.weekdays.join(", ") ?? "Пн-Пт"} readOnly />
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium">
              Начало
              <Input value={profile?.workingHours.start ?? "09:00"} readOnly />
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium">
              Конец
              <Input value={profile?.workingHours.end ?? "18:00"} readOnly />
            </label>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Уведомления</CardTitle>
            <CardDescription>Каналы будут подключены после Supabase realtime.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {notificationRows.map(([label, enabled]) => (
              <div key={label} className="flex items-center justify-between rounded-lg border p-4">
                <span className="font-medium">{label}</span>
                <span className="text-sm text-muted-foreground">
                  {enabled ? "Включено" : "Выключено"}
                </span>
              </div>
            ))}
            <Button disabled>Сохранить настройки</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
