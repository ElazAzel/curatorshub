"use server";

import { revalidatePath } from "next/cache";

import { assignmentReviewInputSchema } from "@/domain/schemas/assignment";
import { getServerActor } from "@/server/auth/session";
import { getOperationsRepository } from "@/server/repositories/provider";

function requiredString(formData: FormData, key: string) {
  const value = formData.get(key);

  if (typeof value !== "string") {
    throw new Error(`Missing field: ${key}`);
  }

  return value;
}

export async function reviewAssignmentAction(formData: FormData) {
  const actor = getServerActor();
  const input = assignmentReviewInputSchema.parse({
    assignmentId: requiredString(formData, "assignmentId"),
    decision: requiredString(formData, "decision"),
    comment: formData.get("comment")?.toString(),
  });

  await getOperationsRepository().addAssignmentReview(actor.id, input);
  revalidatePath("/assignments");
}
