import { z } from "zod";

export const assignmentReviewInputSchema = z.object({
  assignmentId: z.string().uuid(),
  decision: z.enum(["approve", "revision", "escalate"]),
  comment: z.string().max(700).optional(),
});

export type AssignmentReviewInput = z.infer<typeof assignmentReviewInputSchema>;
