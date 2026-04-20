import type {
  CuratorDashboard,
  CuratorLoad,
  SupervisorDashboard,
} from "@/domain/models/dashboard";
import type { Participant } from "@/domain/models/participant";
import type { User } from "@/domain/models/user";
import {
  activeEscalationCount,
  completionRate,
  contactsThisWeek,
  overdueRate,
  redZoneCount,
} from "@/domain/metrics/kpis";
import { getOperationsRepository } from "@/server/repositories/provider";

function assignedTo(user: User, participants: Participant[]) {
  if (user.role === "supervisor") {
    return participants;
  }

  return participants.filter((participant) => participant.curatorId === user.id);
}

export async function getCuratorDashboard(user: User): Promise<CuratorDashboard> {
  const repository = getOperationsRepository();
  const [participants, assignments, chats] = await Promise.all([
    repository.listParticipants(),
    repository.listAssignments(),
    repository.listChats(),
  ]);

  const scopedParticipants = assignedTo(user, participants);
  const scopedIds = new Set(scopedParticipants.map((participant) => participant.id));
  const scopedAssignments = assignments.filter((assignment) =>
    scopedIds.has(assignment.participantId),
  );
  const scopedProfiles = await Promise.all(
    scopedParticipants.map((participant) =>
      repository.getParticipantProfile(participant.id),
    ),
  );
  const allEscalations = scopedProfiles.flatMap((profile) => profile?.escalations ?? []);

  const openEscalations = allEscalations.filter(
    (escalation) => escalation.status !== "resolved",
  );
  const attentionParticipants = scopedParticipants.filter(
    (participant) =>
      participant.status === "needs_attention" ||
      participant.status === "red_zone" ||
      participant.riskLevel === "high" ||
      participant.riskLevel === "critical",
  );
  const overdueAssignments = scopedAssignments.filter(
    (assignment) =>
      assignment.status === "overdue" || assignment.status === "awaiting_review",
  );
  const recentChat = await Promise.all(
    chats.slice(0, 3).map(async (chat) => {
      const messages = await repository.listMessages(chat.id);
      return {
        chat,
        message: messages[0],
      };
    }),
  );
  const recentChatWithMessages = recentChat.filter(
    (item): item is CuratorDashboard["recentChat"][number] => Boolean(item.message),
  );

  return {
    metrics: [
      {
        label: "Назначено участников",
        value: scopedParticipants.length.toString(),
        helper: "В текущей выборке MVP",
        tone: "neutral",
      },
      {
        label: "Требуют внимания",
        value: attentionParticipants.length.toString(),
        helper: "Красная зона и высокий риск",
        tone: attentionParticipants.length > 0 ? "warning" : "success",
      },
      {
        label: "ДЗ в очереди",
        value: overdueAssignments.length.toString(),
        helper: "Просрочено или ждет проверки",
        tone: overdueAssignments.length > 0 ? "warning" : "success",
      },
      {
        label: "Эскалации",
        value: openEscalations.length.toString(),
        helper: "Открытые кейсы",
        tone: openEscalations.length > 0 ? "danger" : "success",
      },
    ],
    attentionParticipants: attentionParticipants.slice(0, 5),
    overdueAssignments: overdueAssignments.slice(0, 5),
    openEscalations: openEscalations.slice(0, 5),
    todayTasks: [
      "Проверить красную зону до 15:00",
      "Закрыть просроченные проверки ДЗ",
      "Обновить следующий шаг у участников без контакта",
      "Отправить еженедельный отчет",
    ],
    recentChat: recentChatWithMessages,
  };
}

export async function getSupervisorDashboard(): Promise<SupervisorDashboard> {
  const repository = getOperationsRepository();
  const [participants, assignments, cohorts, users, profiles] = await Promise.all([
    repository.listParticipants(),
    repository.listAssignments(),
    repository.listCohorts(),
    repository.listUsers(),
    repository.listCuratorProfiles(),
  ]);

  const participantProfiles = await Promise.all(
    participants.map((participant) => repository.getParticipantProfile(participant.id)),
  );
  const escalations = participantProfiles.flatMap(
    (profile) => profile?.escalations ?? [],
  );
  const contactLogs = participantProfiles.flatMap((profile) => profile?.contactLogs ?? []);

  const curatorLoads: CuratorLoad[] = users
    .filter((user) => user.role === "curator")
    .map((curator) => {
      const scopedParticipants = participants.filter(
        (participant) => participant.curatorId === curator.id,
      );
      const scopedEscalations = escalations.filter((escalation) =>
        scopedParticipants.some((participant) => participant.id === escalation.participantId),
      );
      const profile = profiles.find((item) => item.userId === curator.id);

      return {
        curator,
        assignedCount: scopedParticipants.length,
        redZoneCount: redZoneCount(scopedParticipants),
        averageResponseHours: profile?.activityStats.averageResponseHours ?? 0,
        openEscalations: activeEscalationCount(scopedEscalations),
      };
    });

  const redZoneParticipants = participants.filter(
    (participant) =>
      participant.status === "red_zone" || participant.riskLevel === "critical",
  );
  const openEscalations = escalations.filter(
    (escalation) => escalation.status !== "resolved",
  );

  return {
    metrics: [
      {
        label: "Всего участников",
        value: "4 000",
        helper: "4 активные когорты",
        tone: "neutral",
      },
      {
        label: "Красная зона",
        value: redZoneParticipants.length.toString(),
        helper: "Нужна интервенция",
        tone: redZoneParticipants.length > 0 ? "danger" : "success",
      },
      {
        label: "Эскалации",
        value: openEscalations.length.toString(),
        helper: "Открытые кейсы",
        tone: openEscalations.length > 0 ? "warning" : "success",
      },
      {
        label: "Контактов за неделю",
        value: contactsThisWeek(contactLogs).toString(),
        helper: "По участникам в выборке",
        tone: "info",
      },
    ],
    cohortHealth: cohorts.map((cohort) => {
      const scopedParticipants = participants.filter(
        (participant) => participant.cohortId === cohort.id,
      );
      const scopedAssignments = assignments.filter(
        (assignment) => assignment.cohortId === cohort.id,
      );

      return {
        cohort,
        completionRate: completionRate(scopedParticipants),
        overdueRate: overdueRate(scopedAssignments),
        redZoneCount: redZoneCount(scopedParticipants),
      };
    }),
    curatorLoads,
    redZoneParticipants,
    openEscalations,
  };
}
