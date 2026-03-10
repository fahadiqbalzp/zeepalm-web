"use client";

import { BlurFade } from "@/components/ui/blur-fade";
import { copy } from "@/lib/copy";

export function WhatIsFlutter() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <BlurFade inView>
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            {copy.whatIsFlutter.title}
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {copy.whatIsFlutter.body}
          </p>
        </BlurFade>
        <div className="mt-16 grid gap-10 md:grid-cols-3">
          {copy.whatIsFlutter.items.map((item, i) => (
            <BlurFade key={item.title} inView delay={0.1 * (i + 1)}>
              <div>
                <h3 className="font-display text-xl font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
