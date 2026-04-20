import { z } from "zod";

export const contactLogInputSchema = z.object({
  participantId: z.string().uuid(),
  channel: z.enum(["call", "email", "telegram", "chat", "other"]),
  summary: z.string().min(5).max(600),
  outcome: z.string().min(2).max(300),
});

export const nextStepInputSchema = z.object({
  participantId: z.string().uuid(),
  title: z.string().min(3).max(180),
  dueAt: z.string().datetime(),
});

export const escalationInputSchema = z.object({
  participantId: z.string().uuid(),
  reason: z.string().min(8).max(700),
  severity: z.enum(["medium", "high", "critical"]),
});

export const participantStatusInputSchema = z.object({
  participantId: z.string().uuid(),
  status: z.enum([
    "active",
    "needs_attention",
    "paused",
    "red_zone",
    "completed",
    "dropped",
  ]),
});

export type ContactLogInput = z.infer<typeof contactLogInputSchema>;
export type NextStepInput = z.infer<typeof nextStepInputSchema>;
export type EscalationInput = z.infer<typeof escalationInputSchema>;
export type ParticipantStatusInput = z.infer<typeof participantStatusInputSchema>;
