"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Iphone } from "@/components/ui/iphone";
import { BlurFade } from "@/components/ui/blur-fade";
import { copy } from "@/lib/copy";

const HERO_PHONE_IMAGE =
  "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=800&fit=crop";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-[#191A23] bg-[#FAFAFA]">
      {/* Background: soft gradient + decorative blob */}
      <div
        className="pointer-events-none absolute -right-[20%] -top-[30%] h-[80%] w-[70%] rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(circle, #B9FF66 0%, transparent 70%)" }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 h-64 w-96 opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, #B9FF66 0%, transparent 70%)" }}
        aria-hidden
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_0%,rgba(249,250,251,0.8)_50%,#FAFAFA_100%)]" aria-hidden />

      <div className="relative mx-auto flex max-w-[1440px] flex-col items-center gap-14 px-6 py-20 md:flex-row md:justify-between md:gap-16 md:px-[100px] md:py-28">
        {/* Left: copy */}
        <div className="flex max-w-[600px] flex-col gap-8 md:gap-10">
          <BlurFade delay={0} duration={0.5} inView={false}>
            <span className="pill-green inline-block text-[16px] font-medium md:text-[18px]">
              Flutter agency
            </span>
          </BlurFade>
          <BlurFade delay={0.08} duration={0.5} inView={false}>
            <h1 className="text-[42px] font-medium leading-[1.05] tracking-tight text-[#191A23] md:text-[64px] md:leading-[1.05]">
              {(() => {
                const parts = copy.hero.headline.split(". ");
                if (parts.length < 2) return copy.hero.headline;
                return (
                  <>
                    {parts[0]}.
                    <span className="mt-2 block">
                      <span className="pill-green text-[#191A23]">
                        {parts[1]}
                      </span>
                    </span>
                  </>
                );
              })()}
            </h1>
          </BlurFade>
          <BlurFade delay={0.14} duration={0.5} inView={false}>
            <p className="max-w-[520px] text-[18px] leading-[1.5] text-[#191A23]/90 md:text-[20px]">
              {copy.hero.subline}
            </p>
          </BlurFade>
          <BlurFade delay={0.2} duration={0.5} inView={false}>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
              <Link
                href="#contact"
                className="inline-flex w-fit items-center justify-center gap-2 rounded-[14px] bg-[#191A23] px-8 py-4 text-center text-[18px] font-medium leading-7 text-white shadow-[0px_4px_0px_0px_#0d0e12] transition-all duration-200 hover:translate-y-0.5 hover:shadow-[0px_2px_0px_0px_#0d0e12] active:translate-y-1 active:shadow-none md:px-10 md:py-5 md:text-[20px]"
              >
                {copy.hero.ctaPrimary}
              </Link>
              <Link
                href="#work"
                className="group/link inline-flex w-fit items-center gap-2 text-[18px] font-medium text-[#191A23] transition-colors hover:text-[#B9FF66] md:text-[20px]"
              >
                See our work
                <ArrowRight className="h-5 w-5 transition-transform group-hover/link:translate-x-1" aria-hidden />
              </Link>
            </div>
          </BlurFade>
        </div>

        {/* Right: phone image – explicit width so it never collapses */}
        <div className="group relative flex w-[280px] shrink-0 justify-center md:w-[360px] md:justify-end">
          <div
            className="absolute -inset-8 rounded-[3rem] opacity-40 blur-2xl transition-opacity duration-500 group-hover:opacity-60"
            style={{ background: "radial-gradient(circle, #B9FF66 0%, transparent 60%)" }}
            aria-hidden
          />
          <div
            className="relative w-full max-w-[280px] animate-float transition-transform duration-500 ease-out hover:scale-[1.03] hover:-rotate-3 md:max-w-[360px]"
            style={{
              filter: "drop-shadow(0 25px 50px -12px rgba(0,0,0,0.18)) drop-shadow(0 0 0 1px rgba(25,26,35,0.06))",
            }}
          >
            <Iphone
              className="block w-full"
              src={HERO_PHONE_IMAGE}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
