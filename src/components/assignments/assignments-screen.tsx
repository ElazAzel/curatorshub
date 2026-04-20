"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

import type { Assignment } from "@/domain/models/assignment";
import type { Cohort } from "@/domain/models/cohort";
import type { Participant } from "@/domain/models/participant";
import { reviewAssignmentAction } from "@/server/actions/assignment-actions";
import { useDemoRole } from "@/components/navigation/use-demo-role";
import { PageHeader } from "@/components/shared/page-header";
import { AssignmentStatusBadge, RiskBadge } from "@/components/shared/status-badges";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { formatDateTime, formatShortDate } from "@/lib/formatters";

type AssignmentsScreenProps = {
  assignments: Assignment[];
  participants: Participant[];
  cohorts: Cohort[];
};

export function AssignmentsScreen({
  assignments,
  participants,
  cohorts,
}: AssignmentsScreenProps) {
  const [filter, setFilter] = useState<"all" | "awaiting_review" | "overdue" | "escalated">("all");
  const { withRole } = useDemoRole();
  const participantById = new Map(participants.map((participant) => [participant.id, participant]));
  const cohortById = new Map(cohorts.map((cohort) => [cohort.id, cohort]));
  const filteredAssignments = useMemo(
    () =>
      assignments.filter((assignment) =>
        filter === "all" ? true : assignment.status === filter,
      ),
    [assignments, filter],
  );

  return (
    <div>
      <PageHeader
        title="Домашние задания"
        description="Очередь проверки: сначала просрочка и красная зона, затем обычные ревью."
      />
      <Card>
        <CardHeader>
          <CardTitle>Что ждет проверки?</CardTitle>
          <CardDescription>
            Детали и решение находятся прямо в карточке, чтобы не открывать лишние
            экраны.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-wrap gap-2">
            {[
              ["all", "Все"],
              ["awaiting_review", "Ждет проверки"],
              ["overdue", "Просрочено"],
              ["escalated", "Эскалации"],
            ].map(([value, label]) => (
              <Button
                key={value}
                variant={filter === value ? "secondary" : "outline"}
                onClick={() => setFilter(value as typeof filter)}
              >
                {label}
              </Button>
            ))}
          </div>
          <div className="grid gap-4 xl:grid-cols-2">
            {filteredAssignments.map((assignment) => {
              const participant = participantById.get(assignment.participantId);

              return (
                <Card key={assignment.id} className="shadow-none">
                  <CardHeader>
                    <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                      <div>
                        <CardTitle>{assignment.title}</CardTitle>
                        <CardDescription>
                          {assignment.module} · {assignment.lesson}
                        </CardDescription>
                      </div>
                      <AssignmentStatusBadge status={assignment.status} />
                    </div>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-4">
                    <div className="grid gap-3 text-sm md:grid-cols-3">
                      <div>
                        <p className="text-muted-foreground">Участник</p>
                        <Link
                          href={withRole(`/participants/${assignment.participantId}`)}
                          className="font-medium hover:underline"
                        >
                          {participant?.fullName ?? "Не найден"}
                        </Link>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Когорта</p>
                        <p>{cohortById.get(assignment.cohortId)?.name}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Срок</p>
                        <p>{formatDateTime(assignment.dueAt)}</p>
                      </div>
                    </div>
                    {participant ? (
                      <div className="flex flex-wrap gap-2">
                        <RiskBadge risk={participant.riskLevel} />
                        <span className="text-sm text-muted-foreground">
                          Прогресс {participant.progressPercent}%
                        </span>
                      </div>
                    ) : null}
                    <form action={reviewAssignmentAction} className="flex flex-col gap-3">
                      <input name="assignmentId" type="hidden" value={assignment.id} />
                      <Textarea
                        name="comment"
                        placeholder="Короткий комментарий к проверке"
                      />
                      <div className="flex flex-wrap gap-2">
                        <Button name="decision" value="approve" type="submit">
                          Принять
                        </Button>
                        <Button
                          name="decision"
                          value="revision"
                          type="submit"
                          variant="secondary"
                        >
                          На доработку
                        </Button>
                        <Button
                          name="decision"
                          value="escalate"
                          type="submit"
                          variant="outline"
                        >
                          Эскалировать
                        </Button>
                      </div>
                    </form>
                    <p className="text-xs text-muted-foreground">
                      Отправлено:{" "}
                      {assignment.submittedAt
                        ? formatShortDate(assignment.submittedAt)
                        : "нет отправки"}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
