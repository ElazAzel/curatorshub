"use client";

import Link from "next/link";
import { MessageSquare, Phone, Send, ShieldAlert } from "lucide-react";

import type { Cohort } from "@/domain/models/cohort";
import type { ParticipantProfile } from "@/domain/models/participant";
import type { User } from "@/domain/models/user";
import { participantStatusLabels } from "@/domain/labels";
import {
  addContactAction,
  createEscalationAction,
  updateNextStepAction,
  updateParticipantStatusAction,
} from "@/server/actions/participant-actions";
import { useDemoRole } from "@/components/navigation/use-demo-role";
import { PageHeader } from "@/components/shared/page-header";
import { RestrictedState } from "@/components/shared/restricted-state";
import { ParticipantStatusBadge, RiskBadge } from "@/components/shared/status-badges";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Empty,
  EmptyDescription,
  EmptyTitle,
} from "@/components/ui/empty";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { formatDateTime, formatRelative, formatShortDate } from "@/lib/formatters";

type ParticipantProfileScreenProps = {
  profile: ParticipantProfile | null;
  cohorts: Cohort[];
  users: User[];
};

export function ParticipantProfileScreen({
  profile,
  cohorts,
  users,
}: ParticipantProfileScreenProps) {
  const { role, withRole } = useDemoRole();
  const curatorUser = users.find((user) => user.role === "curator");

  if (!profile) {
    return (
      <Empty>
        <EmptyTitle>Участник не найден</EmptyTitle>
        <EmptyDescription>
          Проверьте ссылку или вернитесь к списку участников.
        </EmptyDescription>
        <Button asChild>
          <Link href={withRole("/participants")}>К участникам</Link>
        </Button>
      </Empty>
    );
  }

  if (role === "curator" && profile.participant.curatorId !== curatorUser?.id) {
    return <RestrictedState />;
  }

  const cohort = cohorts.find((item) => item.id === profile.participant.cohortId);
  const curator = users.find((user) => user.id === profile.participant.curatorId);

  return (
    <div>
      <PageHeader
        title={profile.participant.fullName}
        description={`${cohort?.name ?? "Когорта"} · куратор ${curator?.fullName ?? "не назначен"}`}
        action={
          <div className="flex flex-wrap gap-2">
            <Button variant="outline">
              <Phone data-icon="inline-start" />
              Позвонить
            </Button>
            <Button asChild>
              <Link href={withRole("/chat")}>
                <MessageSquare data-icon="inline-start" />
                В чат
              </Link>
            </Button>
          </div>
        }
      />
      <div className="grid gap-5 xl:grid-cols-[0.75fr_1.25fr]">
        <div className="flex flex-col gap-5">
          <Card>
            <CardHeader>
              <CardTitle>Состояние</CardTitle>
              <CardDescription>Главные сигналы по участнику.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="flex flex-wrap gap-2">
                <ParticipantStatusBadge status={profile.participant.status} />
                <RiskBadge risk={profile.participant.riskLevel} />
              </div>
              <div>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Прогресс</span>
                  <span className="font-medium tabular-nums">
                    {profile.participant.progressPercent}%
                  </span>
                </div>
                <Progress value={profile.participant.progressPercent} />
              </div>
              <div className="rounded-lg bg-secondary p-4">
                <p className="text-sm text-muted-foreground">Текущий урок</p>
                <p className="mt-1 font-medium">
                  {profile.participant.currentModule} · {profile.participant.currentLesson}
                </p>
              </div>
              <div className="grid gap-3 text-sm">
                <div>
                  <p className="text-muted-foreground">Контакт</p>
                  <p>{profile.participant.telegram ?? profile.participant.email}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Последний контакт</p>
                  <p>
                    {profile.participant.lastContactAt
                      ? formatRelative(profile.participant.lastContactAt)
                      : "не зафиксирован"}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Следующий шаг</CardTitle>
              <CardDescription>Один понятный шаг вместо длинного плана.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              {profile.nextStep ? (
                <div className="rounded-lg border p-4">
                  <p className="font-medium">{profile.nextStep.title}</p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Срок: {formatDateTime(profile.nextStep.dueAt)}
                  </p>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">Следующий шаг не задан.</p>
              )}
              <form action={updateNextStepAction} className="flex flex-col gap-3">
                <input
                  name="participantId"
                  type="hidden"
                  value={profile.participant.id}
                />
                <Input
                  name="title"
                  placeholder="Например: написать в Telegram и согласовать дедлайн"
                  required
                />
                <Input
                  name="dueAt"
                  defaultValue="2026-04-22T09:00:00.000Z"
                  required
                />
                <Button type="submit">Обновить следующий шаг</Button>
              </form>
            </CardContent>
          </Card>
        </div>
        <div className="flex flex-col gap-5">
          <Card>
            <CardHeader>
              <CardTitle>Быстрые действия</CardTitle>
              <CardDescription>Контакт, статус и эскалация без перехода между экранами.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 lg:grid-cols-3">
              <form action={addContactAction} className="flex flex-col gap-3 rounded-lg border p-4">
                <input
                  name="participantId"
                  type="hidden"
                  value={profile.participant.id}
                />
                <p className="font-medium">Добавить контакт</p>
                <select
                  name="channel"
                  className="h-11 rounded-lg border bg-background px-3 text-sm"
                  defaultValue="telegram"
                >
                  <option value="telegram">Telegram</option>
                  <option value="call">Звонок</option>
                  <option value="email">Email</option>
                  <option value="chat">Чат</option>
                </select>
                <Textarea name="summary" placeholder="Что обсудили" required />
                <Input name="outcome" placeholder="Итог" required />
                <Button type="submit">
                  <Send data-icon="inline-start" />
                  Сохранить
                </Button>
              </form>
              <form
                action={updateParticipantStatusAction}
                className="flex flex-col gap-3 rounded-lg border p-4"
              >
                <input
                  name="participantId"
                  type="hidden"
                  value={profile.participant.id}
                />
                <p className="font-medium">Изменить статус</p>
                <select
                  name="status"
                  className="h-11 rounded-lg border bg-background px-3 text-sm"
                  defaultValue={profile.participant.status}
                >
                  {Object.entries(participantStatusLabels).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
                <Button type="submit" variant="secondary">
                  Обновить статус
                </Button>
              </form>
              <form action={createEscalationAction} className="flex flex-col gap-3 rounded-lg border p-4">
                <input
                  name="participantId"
                  type="hidden"
                  value={profile.participant.id}
                />
                <p className="font-medium">Эскалация</p>
                <select
                  name="severity"
                  className="h-11 rounded-lg border bg-background px-3 text-sm"
                  defaultValue="high"
                >
                  <option value="medium">Средняя</option>
                  <option value="high">Высокая</option>
                  <option value="critical">Критическая</option>
                </select>
                <Textarea name="reason" placeholder="Почему нужен супервизор" required />
                <Button type="submit" variant="destructive">
                  <ShieldAlert data-icon="inline-start" />
                  Создать
                </Button>
              </form>
            </CardContent>
          </Card>
          <div className="grid gap-5 lg:grid-cols-[1fr_0.9fr]">
            <Card>
              <CardHeader>
                <CardTitle>История</CardTitle>
                <CardDescription>Контакты, действия, риски и комментарии.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                {profile.history.map((item) => (
                  <div key={item.id} className="border-l-2 border-primary/30 pl-4">
                    <p className="font-medium">{item.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {item.body}
                    </p>
                    <p className="mt-2 text-xs text-muted-foreground">
                      {formatDateTime(item.createdAt)}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Эскалации</CardTitle>
                <CardDescription>Открытые и прошлые управленческие кейсы.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                {profile.escalations.length === 0 ? (
                  <p className="text-sm text-muted-foreground">Эскалаций нет.</p>
                ) : (
                  profile.escalations.map((escalation) => (
                    <div key={escalation.id} className="rounded-lg border p-4">
                      <div className="flex items-start justify-between gap-3">
                        <p className="font-medium">{escalation.reason}</p>
                        <RiskBadge risk={escalation.severity} />
                      </div>
                      <p className="mt-2 text-sm text-muted-foreground">
                        {escalation.status} · {formatShortDate(escalation.createdAt)}
                      </p>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
