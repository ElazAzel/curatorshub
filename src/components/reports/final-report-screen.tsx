import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

export function FinalReportScreen() {
  return (
    <div>
      <PageHeader
        title="Финальный отчет"
        description="MVP-shell для итогового отчета. Полная логика появится после проверки пользы недельных отчетов."
      />
      <Card>
        <CardHeader>
          <CardTitle>Итоговые выводы</CardTitle>
          <CardDescription>
            Пока форма не отправляет данные: это навигационный экран MVP.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <Textarea placeholder="Ключевые выводы по когорте" />
          <Textarea placeholder="Что улучшить в следующем потоке" />
          <Button disabled>Сохранить финальный отчет</Button>
        </CardContent>
      </Card>
    </div>
  );
}
