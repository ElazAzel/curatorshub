"use client";

import { AlertTriangle } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <Alert className="border-rose-200 bg-rose-50">
      <AlertTriangle className="size-4" aria-hidden="true" />
      <AlertTitle>Не удалось загрузить данные</AlertTitle>
      <AlertDescription>{error.message}</AlertDescription>
      <div className="mt-4">
        <Button onClick={reset}>Повторить</Button>
      </div>
    </Alert>
  );
}
