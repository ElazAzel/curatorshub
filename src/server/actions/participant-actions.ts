"use server";

import { revalidatePath } from "next/cache";

import {
  contactLogInputSchema,
  escalationInputSchema,
  nextStepInputSchema,
  participantStatusInputSchema,
} from "@/domain/schemas/participant";
import { getServerActor } from "@/server/auth/session";
import { getOperationsRepository } from "@/server/repositories/provider";

function requiredString(formData: FormData, key: string) {
  const value = formData.get(key);

  if (typeof value !== "string") {
    throw new Error(`Missing field: ${key}`);
  }

  return value;
}

export async function addContactAction(formData: FormData) {
  const actor = getServerActor();
  const input = contactLogInputSchema.parse({
    participantId: requiredString(formData, "participantId"),
    channel: requiredString(formData, "channel"),
    summary: requiredString(formData, "summary"),
    outcome: requiredString(formData, "outcome"),
  });

  await getOperationsRepository().addContactLog(actor.id, input);
  revalidatePath(`/participants/${input.participantId}`);
}

export async function updateNextStepAction(formData: FormData) {
  const actor = getServerActor();
  const input = nextStepInputSchema.parse({
    participantId: requiredString(formData, "participantId"),
    title: requiredString(formData, "title"),
    dueAt: requiredString(formData, "dueAt"),
  });

  await getOperationsRepository().updateNextStep(actor.id, input);
  revalidatePath(`/participants/${input.participantId}`);
}

export async function updateParticipantStatusAction(formData: FormData) {
  const actor = getServerActor();
  const input = participantStatusInputSchema.parse({
    participantId: requiredString(formData, "participantId"),
    status: requiredString(formData, "status"),
  });

  await getOperationsRepository().updateParticipantStatus(
    actor.id,
    input.participantId,
    input.status,
  );
  revalidatePath(`/participants/${input.participantId}`);
}

export async function createEscalationAction(formData: FormData) {
  const actor = getServerActor();
  const input = escalationInputSchema.parse({
    participantId: requiredString(formData, "participantId"),
    reason: requiredString(formData, "reason"),
    severity: requiredString(formData, "severity"),
  });

  await getOperationsRepository().createEscalation(actor.id, input);
  revalidatePath(`/participants/${input.participantId}`);
}
