import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyDescription,
  EmptyTitle,
} from "@/components/ui/empty";

export function RestrictedState() {
  return (
    <Empty>
      <EmptyTitle>Доступ ограничен</EmptyTitle>
      <EmptyDescription>
        Этот раздел доступен только супервизору. Для кураторской работы перейдите
        на главный экран или к своим участникам.
      </EmptyDescription>
      <Button asChild>
        <Link href="/dashboard">На главную</Link>
      </Button>
    </Empty>
  );
}
