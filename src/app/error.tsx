"use client";

import { Button, ButtonLink } from "@/components/ui/Button";
import { useI18n } from "@/i18n";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const { c } = useI18n();
  return (
    <section className="container-x flex min-h-[86dvh] flex-col justify-center pb-24 pt-[calc(var(--header-h)+4rem)]">
      <h1 className="display max-w-4xl text-d2">{c.errors.title}</h1>
      <p className="mt-6 max-w-xl text-lead text-muted">{c.errors.body}</p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Button onClick={reset}>{c.errors.retry}</Button>
        <ButtonLink href="/" variant="outline">
          {c.notFound.home}
        </ButtonLink>
      </div>
    </section>
  );
}
