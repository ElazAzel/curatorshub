import { z } from "zod";

export const weeklyReportInputSchema = z.object({
  curatorId: z.string().uuid(),
  cohortId: z.string().uuid(),
  weekStart: z.string().datetime(),
  insights: z.string().min(10).max(1200),
  blockers: z.string().max(1200),
  comments: z.string().max(1200),
});

export const finalReportInputSchema = z.object({
  curatorId: z.string().uuid(),
  cohortId: z.string().uuid(),
  periodStart: z.string().datetime(),
  periodEnd: z.string().datetime(),
  conclusions: z.string().min(10).max(2000),
});

export type WeeklyReportInput = z.infer<typeof weeklyReportInputSchema>;
export type FinalReportInput = z.infer<typeof finalReportInputSchema>;
