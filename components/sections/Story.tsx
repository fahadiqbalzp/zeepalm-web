"use client";

import { BlurFade } from "@/components/ui/blur-fade";
import { copy } from "@/lib/copy";

export function Story() {
  return (
    <section className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-4 md:px-6">
        <BlurFade inView>
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            {copy.story.title}
          </h2>
        </BlurFade>
        <div className="mt-14 space-y-12 md:space-y-16">
          {copy.story.milestones.map((m, i) => (
            <BlurFade key={m.year} inView delay={0.05 * (i + 1)}>
              <div className="flex gap-8 md:gap-12">
                <div className="shrink-0 font-display text-2xl font-bold text-primary md:text-3xl">
                  {m.year}
                </div>
                <p className="pt-1 text-lg leading-relaxed text-muted-foreground">
                  {m.text}
                </p>
              </div>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
