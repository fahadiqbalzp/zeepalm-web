"use client";

import Link from "next/link";
import { BlurFade } from "@/components/ui/blur-fade";
import { copy } from "@/lib/copy";

export function Intro() {
  return (
    <section className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-4 md:px-6">
        <BlurFade inView>
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            {copy.intro.title}
          </h2>
          <p className="mt-8 text-lg leading-relaxed text-muted-foreground">
            {copy.intro.body}
          </p>
          <Link
            href={copy.intro.href}
            className="mt-10 inline-block font-semibold text-primary transition-colors hover:opacity-90"
          >
            {copy.intro.cta} →
          </Link>
        </BlurFade>
      </div>
    </section>
  );
}
