import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-background px-4 py-10">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-lg bg-primary text-sm font-bold text-primary-foreground">
            CH
          </div>
          <h1 className="text-3xl font-semibold tracking-normal">CuratorsHub</h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Легкий workspace для ежедневной работы кураторов и супервизоров.
          </p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Как войти?</CardTitle>
            <CardDescription>
              Для MVP доступен демо-вход. Позже здесь будет Supabase Auth с email
              и Google.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <form className="flex flex-col gap-3">
              <label className="text-sm font-medium" htmlFor="email">
                Email
              </label>
              <Input id="email" placeholder="name@company.com" type="email" />
              <Button asChild>
                <Link href="/dashboard?role=curator">
                  <Mail data-icon="inline-start" />
                  Войти как куратор
                </Link>
              </Button>
            </form>
            <Button asChild variant="outline">
              <Link href="/dashboard?role=supervisor">
                Войти через Google как супервизор
                <ArrowRight data-icon="inline-end" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
