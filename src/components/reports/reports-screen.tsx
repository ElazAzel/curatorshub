import Link from "next/link";

import type { Cohort } from "@/domain/models/cohort";
import type { FinalReport, WeeklyReport } from "@/domain/models/report";
import type { User } from "@/domain/models/user";
import { PageHeader } from "@/components/shared/page-header";
import { ReportStatusBadge } from "@/components/shared/status-badges";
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
import { formatShortDate } from "@/lib/formatters";

type ReportsScreenProps = {
  weeklyReports: WeeklyReport[];
  finalReports: FinalReport[];
  cohorts: Cohort[];
  users: User[];
};

export function ReportsScreen({
  weeklyReports,
  finalReports,
  cohorts,
  users,
}: ReportsScreenProps) {
  const cohortById = new Map(cohorts.map((cohort) => [cohort.id, cohort]));
  const userById = new Map(users.map((user) => [user.id, user]));

  return (
    <div>
      <PageHeader
        title="Отчеты"
        description="Автометрики заполняются системой, вручную остаются выводы, блокеры и комментарии."
        action={
          <Button asChild>
            <Link href="/reports/weekly">Заполнить недельный</Link>
          </Button>
        }
      />
      <div className="grid gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Недельные отчеты</CardTitle>
            <CardDescription>Статус по текущей неделе и недавним отправкам.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Куратор</TableHead>
                  <TableHead>Когорта</TableHead>
                  <TableHead>Неделя</TableHead>
                  <TableHead>Статус</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {weeklyReports.map((report) => (
                  <TableRow key={report.id}>
                    <TableCell>{userById.get(report.curatorId)?.fullName}</TableCell>
                    <TableCell>{cohortById.get(report.cohortId)?.name}</TableCell>
                    <TableCell>{formatShortDate(report.weekStart)}</TableCell>
                    <TableCell>
                      <ReportStatusBadge status={report.status} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Финальные отчеты</CardTitle>
            <CardDescription>Shell для MVP, глубокая проверка появится во V2.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {finalReports.map((report) => (
              <div key={report.id} className="rounded-lg border p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-medium">
                      {cohortById.get(report.cohortId)?.name} ·{" "}
                      {userById.get(report.curatorId)?.fullName}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {formatShortDate(report.periodStart)} -{" "}
                      {formatShortDate(report.periodEnd)}
                    </p>
                  </div>
                  <ReportStatusBadge status={report.status} />
                </div>
              </div>
            ))}
            <Button asChild variant="outline">
              <Link href="/reports/final">Открыть финальный отчет</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
