"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";

import type { Cohort } from "@/domain/models/cohort";
import type { Participant } from "@/domain/models/participant";
import type { User } from "@/domain/models/user";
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
import {
  Empty,
  EmptyDescription,
  EmptyTitle,
} from "@/components/ui/empty";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { formatRelative } from "@/lib/formatters";

type ParticipantsListScreenProps = {
  participants: Participant[];
  cohorts: Cohort[];
  users: User[];
};

export function ParticipantsListScreen({
  participants,
  cohorts,
  users,
}: ParticipantsListScreenProps) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "attention" | "red_zone" | "overdue">("all");
  const { role, withRole } = useDemoRole();
  const curatorUser = users.find((user) => user.role === "curator");
  const visibleParticipants =
    role === "supervisor"
      ? participants
      : participants.filter((participant) => participant.curatorId === curatorUser?.id);

  const filteredParticipants = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return visibleParticipants.filter((participant) => {
      const matchesQuery =
        normalizedQuery.length === 0 ||
        participant.fullName.toLowerCase().includes(normalizedQuery) ||
        participant.email?.toLowerCase().includes(normalizedQuery) ||
        participant.telegram?.toLowerCase().includes(normalizedQuery);
      const matchesFilter =
        filter === "all" ||
        (filter === "attention" && participant.status === "needs_attention") ||
        (filter === "red_zone" && participant.status === "red_zone") ||
        (filter === "overdue" && participant.riskLevel !== "low");

      return matchesQuery && matchesFilter;
    });
  }, [filter, query, visibleParticipants]);

  const cohortById = new Map(cohorts.map((cohort) => [cohort.id, cohort]));
  const userById = new Map(users.map((user) => [user.id, user]));

  return (
    <div>
      <PageHeader
        title="Участники"
        description="Поиск, фильтры и быстрый переход к действиям по участнику."
        action={
          <Button variant="outline">Сохранить фильтр</Button>
        }
      />
      <Card>
        <CardHeader>
          <CardTitle>Кого нужно найти или обработать?</CardTitle>
          <CardDescription>
            На мобильном экране список превращается в крупные карточки с теми же
            действиями.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-col gap-3 md:flex-row">
            <div className="flex min-h-11 flex-1 items-center gap-2 rounded-lg border bg-background px-3">
              <Search className="size-4 text-muted-foreground" aria-hidden="true" />
              <Input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Имя, email или Telegram"
                className="border-0 bg-transparent px-0 focus-visible:ring-0"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                ["all", "Все"],
                ["attention", "Нужно внимание"],
                ["red_zone", "Красная зона"],
                ["overdue", "Риск"],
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
          </div>
          {filteredParticipants.length === 0 ? (
            <Empty>
              <EmptyTitle>Ничего не найдено</EmptyTitle>
              <EmptyDescription>
                Измените запрос или сбросьте фильтр, чтобы вернуться к рабочей
                очереди.
              </EmptyDescription>
              <Button onClick={() => setFilter("all")}>Сбросить фильтр</Button>
            </Empty>
          ) : (
            <>
              <div className="hidden md:block">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Участник</TableHead>
                      <TableHead>Когорта</TableHead>
                      <TableHead>Куратор</TableHead>
                      <TableHead>Прогресс</TableHead>
                      <TableHead>Статус</TableHead>
                      <TableHead>Риск</TableHead>
                      <TableHead />
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredParticipants.map((participant) => (
                      <TableRow key={participant.id}>
                        <TableCell>
                          <div>
                            <p className="font-medium">{participant.fullName}</p>
                            <p className="text-sm text-muted-foreground">
                              {participant.telegram ?? participant.email}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell>{cohortById.get(participant.cohortId)?.name}</TableCell>
                        <TableCell>{userById.get(participant.curatorId)?.fullName}</TableCell>
                        <TableCell className="min-w-36">
                          <div className="flex items-center gap-2">
                            <Progress value={participant.progressPercent} />
                            <span className="text-sm tabular-nums">
                              {participant.progressPercent}%
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <ParticipantStatusBadge status={participant.status} />
                        </TableCell>
                        <TableCell>
                          <RiskBadge risk={participant.riskLevel} />
                        </TableCell>
                        <TableCell className="text-right">
                          <Button asChild variant="ghost" size="sm">
                            <Link href={withRole(`/participants/${participant.id}`)}>
                              Открыть
                            </Link>
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              <div className="grid gap-3 md:hidden">
                {filteredParticipants.map((participant) => (
                  <Link
                    key={participant.id}
                    href={withRole(`/participants/${participant.id}`)}
                    className="rounded-lg border p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-medium">{participant.fullName}</p>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {cohortById.get(participant.cohortId)?.name} ·{" "}
                          {participant.lastContactAt
                            ? formatRelative(participant.lastContactAt)
                            : "без контакта"}
                        </p>
                      </div>
                      <RiskBadge risk={participant.riskLevel} />
                    </div>
                    <div className="mt-4 flex items-center gap-2">
                      <Progress value={participant.progressPercent} />
                      <span className="text-sm tabular-nums">
                        {participant.progressPercent}%
                      </span>
                    </div>
                    <div className="mt-3">
                      <ParticipantStatusBadge status={participant.status} />
                    </div>
                  </Link>
                ))}
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
