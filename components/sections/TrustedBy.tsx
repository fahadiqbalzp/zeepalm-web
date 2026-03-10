"use client";

import { Marquee } from "@/components/ui/marquee";
import { BlurFade } from "@/components/ui/blur-fade";
import { Logo1, Logo2, Logo3 } from "@/components/logos/marquee-logos";
import { copy } from "@/lib/copy";

const MARQUEE_LOGOS = [
  { id: "logo1", Component: Logo1 },
  { id: "logo2", Component: Logo2 },
  { id: "logo3", Component: Logo3 },
];

export function TrustedBy() {
  return (
    <section className="border-b border-[#191A23] bg-white py-12">
      <div className="mx-auto max-w-[1440px] px-6 md:px-[100px]">
        <BlurFade inView delay={0.05}>
          <p className="mb-10 text-center text-[14px] font-medium uppercase tracking-widest text-[#191A23]/70">
            {copy.trustedBy.title}
          </p>
        </BlurFade>
        <BlurFade inView delay={0.1}>
          <div className="overflow-hidden">
            <Marquee pauseOnHover className="[--duration:40s] [--gap:3rem]" repeat={3}>
              {MARQUEE_LOGOS.map(({ id, Component }) => (
                <div
                  key={id}
                  className="flex h-10 flex-shrink-0 items-center justify-center px-8 transition-opacity hover:opacity-90"
                >
                  <Component className="h-10 w-auto" />
                </div>
              ))}
            </Marquee>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
