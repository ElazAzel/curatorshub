"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock3 } from "lucide-react";

import type { CuratorDashboard, SupervisorDashboard } from "@/domain/models/dashboard";
import { assignmentStatusLabels } from "@/domain/labels";
import { useDemoRole } from "@/components/navigation/use-demo-role";
import { PageHeader } from "@/components/shared/page-header";
import { ParticipantStatusBadge, RiskBadge } from "@/components/shared/status-badges";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { MetricCard } from "@/components/dashboard/metric-card";
import { formatRelative, formatShortDate } from "@/lib/formatters";

type DashboardScreenProps = {
  curatorDashboard: CuratorDashboard;
  supervisorDashboard: SupervisorDashboard;
};

export function DashboardScreen({
  curatorDashboard,
  supervisorDashboard,
}: DashboardScreenProps) {
  const { role, withRole } = useDemoRole();

  if (role === "curator") {
    return (
      <div>
        <PageHeader
          title="Что требует внимания сегодня"
          description="Ежедневная очередь куратора: участники в риске, проверки ДЗ, эскалации и отчет."
          action={
            <Button asChild>
              <Link href={withRole("/reports/weekly")}>Заполнить отчет</Link>
            </Button>
          }
        />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {curatorDashboard.metrics.map((metric) => (
            <MetricCard key={metric.label} metric={metric} />
          ))}
        </div>
        <div className="mt-6 grid gap-5 xl:grid-cols-[1.35fr_0.65fr]">
          <Card>
            <CardHeader>
              <CardTitle>Требуют внимания</CardTitle>
              <CardDescription>
                Откройте участника, обновите следующий шаг или создайте эскалацию.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              {curatorDashboard.attentionParticipants.map((participant) => (
                <Link
                  key={participant.id}
                  href={withRole(`/participants/${participant.id}`)}
                  className="flex flex-col gap-3 rounded-lg border p-4 transition-colors hover:bg-muted/40 md:flex-row md:items-center md:justify-between"
                >
                  <div className="min-w-0">
                    <p className="font-medium">{participant.fullName}</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {participant.currentModule} · {participant.currentLesson}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <ParticipantStatusBadge status={participant.status} />
                    <RiskBadge risk={participant.riskLevel} />
                  </div>
                </Link>
              ))}
            </CardContent>
          </Card>
          <div className="flex flex-col gap-5">
            <Card>
              <CardHeader>
                <CardTitle>Сегодня</CardTitle>
                <CardDescription>Короткий план без лишних экранов.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                {curatorDashboard.todayTasks.map((task) => (
                  <div key={task} className="flex gap-3 text-sm">
                    <CheckCircle2 className="mt-0.5 size-4 text-primary" aria-hidden="true" />
                    <span>{task}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>ДЗ в очереди</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                {curatorDashboard.overdueAssignments.map((assignment) => (
                  <div key={assignment.id} className="rounded-lg border p-3">
                    <p className="font-medium">{assignment.title}</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {assignmentStatusLabels[assignment.status]} · до{" "}
                      {formatShortDate(assignment.dueAt)}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title="Где риск и кто перегружен"
        description="Сводка супервизора: когорты, кураторы, красная зона и открытые эскалации."
        action={
          <Button asChild>
            <Link href={withRole("/team")}>Открыть команду</Link>
          </Button>
        }
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {supervisorDashboard.metrics.map((metric) => (
          <MetricCard key={metric.label} metric={metric} />
        ))}
      </div>
      <div className="mt-6 grid gap-5 xl:grid-cols-[1fr_1fr]">
        <Card>
          <CardHeader>
            <CardTitle>Здоровье когорт</CardTitle>
            <CardDescription>Минимум метрик, только управленческий сигнал.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            {supervisorDashboard.cohortHealth.map((item) => (
              <div key={item.cohort.id} className="rounded-lg border p-4">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <div>
                    <p className="font-medium">{item.cohort.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {item.cohort.participantCount} участников
                    </p>
                  </div>
                  <span className="text-sm font-medium tabular-nums">
                    {item.completionRate}%
                  </span>
                </div>
                <Progress value={item.completionRate} />
                <div className="mt-3 flex justify-between text-sm text-muted-foreground">
                  <span>Просрочка {item.overdueRate}%</span>
                  <span>Красная зона {item.redZoneCount}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Нагрузка кураторов</CardTitle>
            <CardDescription>Переход к куратору в один клик.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {supervisorDashboard.curatorLoads.map((load) => (
              <Link
                key={load.curator.id}
                href={withRole(`/team/${load.curator.id}`)}
                className="flex flex-col gap-3 rounded-lg border p-4 transition-colors hover:bg-muted/40 md:flex-row md:items-center md:justify-between"
              >
                <div>
                  <p className="font-medium">{load.curator.fullName}</p>
                  <p className="text-sm text-muted-foreground">
                    {load.assignedCount} участников · ответ {load.averageResponseHours} ч
                  </p>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock3 className="size-4" aria-hidden="true" />
                  {load.openEscalations} эск.
                  <ArrowRight className="size-4" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </CardContent>
        </Card>
      </div>
      <Card className="mt-5">
        <CardHeader>
          <CardTitle>Красная зона</CardTitle>
          <CardDescription>Участники, которые требуют управленческого внимания.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-2">
          {supervisorDashboard.redZoneParticipants.map((participant) => (
            <Link
              key={participant.id}
              href={withRole(`/participants/${participant.id}`)}
              className="rounded-lg border p-4 transition-colors hover:bg-muted/40"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-medium">{participant.fullName}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Последний контакт{" "}
                    {participant.lastContactAt
                      ? formatRelative(participant.lastContactAt)
                      : "не зафиксирован"}
                  </p>
                </div>
                <RiskBadge risk={participant.riskLevel} />
              </div>
            </Link>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
