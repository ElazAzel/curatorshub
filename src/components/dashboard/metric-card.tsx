import type { MetricCardModel } from "@/domain/models/common";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/cn";

const toneClassName: Record<MetricCardModel["tone"], string> = {
  neutral: "text-foreground",
  success: "text-emerald-700",
  warning: "text-amber-700",
  danger: "text-rose-700",
  info: "text-sky-700",
};

export function MetricCard({ metric }: { metric: MetricCardModel }) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm text-muted-foreground">{metric.label}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className={cn("text-3xl font-semibold tabular-nums", toneClassName[metric.tone])}>
          {metric.value}
        </p>
        <p className="mt-2 text-sm text-muted-foreground">{metric.helper}</p>
      </CardContent>
    </Card>
  );
}
