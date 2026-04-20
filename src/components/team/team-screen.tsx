"use client";

import Link from "next/link";

import type { Participant } from "@/domain/models/participant";
import type { WeeklyReport } from "@/domain/models/report";
import type { CuratorProfile, User } from "@/domain/models/user";
import { useDemoRole } from "@/components/navigation/use-demo-role";
import { PageHeader } from "@/components/shared/page-header";
import { RestrictedState } from "@/components/shared/restricted-state";
import { RiskBadge } from "@/components/shared/status-badges";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type TeamScreenProps = {
  curators: User[];
  profiles: CuratorProfile[];
  participants: Participant[];
  weeklyReports: WeeklyReport[];
};

export function TeamScreen({
  curators,
  profiles,
  participants,
  weeklyReports,
}: TeamScreenProps) {
  const { role, withRole } = useDemoRole();

  if (role !== "supervisor") {
    return <RestrictedState />;
  }

  return (
    <div>
      <PageHeader
        title="Команда"
        description="Как работают кураторы: нагрузка, проблемные кейсы, отчеты и скорость реакции."
      />
      <Card>
        <CardHeader>
          <CardTitle>Кураторы</CardTitle>
          <CardDescription>Детальная карточка открывается в один клик.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Куратор</TableHead>
                <TableHead>Участники</TableHead>
                <TableHead>Красная зона</TableHead>
                <TableHead>Ответ</TableHead>
                <TableHead>Отчеты</TableHead>
                <TableHead />
              </TableRow>
            </TableHeader>
            <TableBody>
              {curators.map((curator) => {
                const scopedParticipants = participants.filter(
                  (participant) => participant.curatorId === curator.id,
                );
                const profile = profiles.find((item) => item.userId === curator.id);
                const reports = weeklyReports.filter(
                  (report) => report.curatorId === curator.id,
                );
                const redZone = scopedParticipants.filter(
                  (participant) => participant.riskLevel === "critical",
                );

                return (
                  <TableRow key={curator.id}>
                    <TableCell>
                      <p className="font-medium">{curator.fullName}</p>
                      <p className="text-sm text-muted-foreground">{curator.email}</p>
                    </TableCell>
                    <TableCell>{scopedParticipants.length}</TableCell>
                    <TableCell>
                      <span className="font-medium tabular-nums">{redZone.length}</span>
                    </TableCell>
                    <TableCell>
                      {profile?.activityStats.averageResponseHours ?? 0} ч
                    </TableCell>
                    <TableCell>{reports.length}</TableCell>
                    <TableCell className="text-right">
                      <Button asChild variant="ghost" size="sm">
                        <Link href={withRole(`/team/${curator.id}`)}>Открыть</Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        {participants
          .filter((participant) => participant.riskLevel === "critical")
          .map((participant) => (
            <Link
              key={participant.id}
              href={withRole(`/participants/${participant.id}`)}
              className="rounded-lg border bg-card p-4 transition-colors hover:bg-muted/40"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-medium">{participant.fullName}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Проблемный кейс · прогресс {participant.progressPercent}%
                  </p>
                </div>
                <RiskBadge risk={participant.riskLevel} />
              </div>
            </Link>
          ))}
      </div>
    </div>
  );
}
