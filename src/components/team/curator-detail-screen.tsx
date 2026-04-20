"use client";

import Link from "next/link";

import type { Participant } from "@/domain/models/participant";
import type { WeeklyReport } from "@/domain/models/report";
import type { CuratorProfile, User } from "@/domain/models/user";
import { useDemoRole } from "@/components/navigation/use-demo-role";
import { PageHeader } from "@/components/shared/page-header";
import { RestrictedState } from "@/components/shared/restricted-state";
import { ParticipantStatusBadge, RiskBadge, ReportStatusBadge } from "@/components/shared/status-badges";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type CuratorDetailScreenProps = {
  curator: User | null;
  profile?: CuratorProfile;
  participants: Participant[];
  weeklyReports: WeeklyReport[];
};

export function CuratorDetailScreen({
  curator,
  profile,
  participants,
  weeklyReports,
}: CuratorDetailScreenProps) {
  const { role, withRole } = useDemoRole();

  if (role !== "supervisor") {
    return <RestrictedState />;
  }

  if (!curator) {
    return <RestrictedState />;
  }

  const redZone = participants.filter(
    (participant) => participant.status === "red_zone" || participant.riskLevel === "critical",
  );

  return (
    <div>
      <PageHeader
        title={curator.fullName}
        description="Где у куратора нагрузка, задержки и проблемные кейсы."
        action={
          <Button asChild variant="outline">
            <Link href={withRole("/team")}>К команде</Link>
          </Button>
        }
      />
      <div className="grid gap-4 md:grid-cols-4">
        {[
          ["Участники", participants.length],
          ["Красная зона", redZone.length],
          ["Ответ, ч", profile?.activityStats.averageResponseHours ?? 0],
          ["Отчеты", weeklyReports.length],
        ].map(([label, value]) => (
          <Card key={label}>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-muted-foreground">{label}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-semibold tabular-nums">{value}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="mt-5 grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <CardHeader>
            <CardTitle>Назначенные участники</CardTitle>
            <CardDescription>Приоритетные кейсы сверху.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {participants.map((participant) => (
              <Link
                key={participant.id}
                href={withRole(`/participants/${participant.id}`)}
                className="rounded-lg border p-4 transition-colors hover:bg-muted/40"
              >
                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="font-medium">{participant.fullName}</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {participant.currentModule} · {participant.progressPercent}%
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <ParticipantStatusBadge status={participant.status} />
                    <RiskBadge risk={participant.riskLevel} />
                  </div>
                </div>
              </Link>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Недельные отчеты</CardTitle>
            <CardDescription>Последние отправки и черновики.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {weeklyReports.length === 0 ? (
              <p className="text-sm text-muted-foreground">Отчетов пока нет.</p>
            ) : (
              weeklyReports.map((report) => (
                <div key={report.id} className="rounded-lg border p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-medium">{report.insights || "Без инсайтов"}</p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Блокеры: {report.blockers || "нет"}
                      </p>
                    </div>
                    <ReportStatusBadge status={report.status} />
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
