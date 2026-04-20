"use server";

import { revalidatePath } from "next/cache";

import { weeklyReportInputSchema } from "@/domain/schemas/report";
import { getWeeklyReportDraft } from "@/server/services/report-service";
import { getServerActor } from "@/server/auth/session";
import { getOperationsRepository } from "@/server/repositories/provider";

function requiredString(formData: FormData, key: string) {
  const value = formData.get(key);

  if (typeof value !== "string") {
    throw new Error(`Missing field: ${key}`);
  }

  return value;
}

export async function submitWeeklyReportAction(formData: FormData) {
  const actor = getServerActor();
  const input = weeklyReportInputSchema.parse({
    curatorId: requiredString(formData, "curatorId"),
    cohortId: requiredString(formData, "cohortId"),
    weekStart: requiredString(formData, "weekStart"),
    insights: requiredString(formData, "insights"),
    blockers: requiredString(formData, "blockers"),
    comments: requiredString(formData, "comments"),
  });
  const draft = await getWeeklyReportDraft(actor);

  await getOperationsRepository().saveWeeklyReport({
    ...input,
    metricsSnapshot: draft.metricsSnapshot,
    submittedAt: new Date().toISOString(),
  });
  revalidatePath("/reports");
  revalidatePath("/reports/weekly");
}
