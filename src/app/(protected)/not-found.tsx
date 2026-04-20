import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Empty, EmptyDescription, EmptyTitle } from "@/components/ui/empty";

export default function NotFound() {
  return (
    <Empty>
      <EmptyTitle>Страница не найдена</EmptyTitle>
      <EmptyDescription>
        Возможно, ссылка устарела или у вас нет доступа к этому рабочему экрану.
      </EmptyDescription>
      <Button asChild>
        <Link href="/dashboard">На главную</Link>
      </Button>
    </Empty>
  );
}
