import { submitWeeklyReportAction } from "@/server/actions/report-actions";
import type { ReportMetricsSnapshot } from "@/domain/models/report";
import type { Cohort } from "@/domain/models/cohort";
import type { User } from "@/domain/models/user";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

export function WeeklyReportForm({
  curator,
  cohort,
  metricsSnapshot,
}: {
  curator: User;
  cohort: Cohort;
  metricsSnapshot: ReportMetricsSnapshot;
}) {
  return (
    <div>
      <PageHeader
        title="Недельный отчет"
        description="Метрики уже заполнены. Добавьте только управленческие выводы и блокеры."
      />
      <div className="grid gap-5 xl:grid-cols-[0.7fr_1.3fr]">
        <Card>
          <CardHeader>
            <CardTitle>Автометрики</CardTitle>
            <CardDescription>Снимок системы на момент отправки.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3">
            {[
              ["Участники", metricsSnapshot.assignedParticipants],
              ["Нужно внимание", metricsSnapshot.attentionNeeded],
              ["Просроченные ДЗ", metricsSnapshot.overdueAssignments],
              ["Эскалации", metricsSnapshot.openEscalations],
              ["Контакты", metricsSnapshot.contactsThisWeek],
            ].map(([label, value]) => (
              <div key={label} className="flex items-center justify-between rounded-lg border p-3">
                <span className="text-sm text-muted-foreground">{label}</span>
                <span className="text-lg font-semibold tabular-nums">{value}</span>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Выводы недели</CardTitle>
            <CardDescription>
              {curator.fullName} · {cohort.name}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form action={submitWeeklyReportAction} className="flex flex-col gap-4">
              <input name="curatorId" type="hidden" value={curator.id} />
              <input name="cohortId" type="hidden" value={cohort.id} />
              <input
                name="weekStart"
                type="hidden"
                value="2026-04-20T00:00:00.000Z"
              />
              <label className="flex flex-col gap-2 text-sm font-medium">
                Инсайты
                <Textarea
                  name="insights"
                  placeholder="Что сработало, где участники двигались быстрее?"
                  required
                />
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium">
                Блокеры
                <Textarea
                  name="blockers"
                  placeholder="Что мешает прогрессу и требует решения?"
                />
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium">
                Комментарии
                <Textarea
                  name="comments"
                  placeholder="Контекст для супервизора"
                />
              </label>
              <Button type="submit">Отправить отчет</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
