"use client";

import Link from "next/link";
import {
  ArrowRight,
  Smartphone,
  Palette,
  Search,
  Wrench,
  Layers,
  Plug,
  type LucideIcon,
} from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { copy } from "@/lib/copy";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<string, LucideIcon> = {
  Smartphone,
  Palette,
  Search,
  Wrench,
  Layers,
  Plug,
};

const CARD_STYLES = [
  "bg-[#F3F3F3] text-[#191A23]",
  "bg-[#B9FF66] text-[#191A23]",
  "bg-[#191A23] text-white",
  "bg-[#F3F3F3] text-[#191A23]",
  "bg-[#B9FF66] text-[#191A23]",
  "bg-[#191A23] text-white",
] as const;

const PILL_STYLES = [
  "bg-[#B9FF66] text-black",
  "bg-white text-black",
  "bg-white text-black",
  "bg-[#B9FF66] text-black",
  "bg-white text-black",
  "bg-[#B9FF66] text-black",
] as const;

const LINK_COLOR = [
  "text-[#191A23]",
  "text-[#191A23]",
  "text-white",
  "text-[#191A23]",
  "text-[#191A23]",
  "text-white",
] as const;

const ICON_BOX_BG = [
  "bg-[#B9FF66]",
  "bg-white",
  "bg-[#B9FF66]",
  "bg-[#B9FF66]",
  "bg-white",
  "bg-[#B9FF66]",
] as const;

export function Services() {
  return (
    <section id="services" className="scroll-mt-[72px] border-b border-[#191A23] bg-white py-16 md:py-20">
      <div className="mx-auto max-w-[1440px] px-6 md:px-[100px]">
        <BlurFade inView delay={0}>
          <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-start md:gap-10">
            <div className="pill-green shrink-0">
              <h2 className="text-[40px] font-medium leading-[1] text-black">
                {copy.services.title}
              </h2>
            </div>
            <p className="max-w-[580px] text-[18px] leading-[1] text-[#191A23]">
              {copy.services.subtitle}
            </p>
          </div>
        </BlurFade>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:gap-10">
          {copy.services.items.map((item, i) => {
            const Icon = ICON_MAP[item.icon] ?? Smartphone;
            return (
              <BlurFade key={item.title} inView delay={0.05 * (i + 1)}>
                <div
                  className={cn(
                    "group relative min-h-[200px] overflow-visible rounded-[45px] border-2 border-[#191A23] p-8 shadow-[0px_5px_0px_0px_#191A23] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0px_8px_0px_0px_#191A23] md:p-10",
                    CARD_STYLES[i % 6]
                  )}
                >
                  <div className="pr-24 md:pr-28">
                    <div className={cn("pill-green w-fit", PILL_STYLES[i % 6])}>
                      <h3 className="text-[24px] font-medium leading-[1] text-black md:text-[30px]">
                        {item.title}
                      </h3>
                    </div>
                    <Link
                      href="#contact"
                      className={cn(
                        "mt-6 inline-flex w-fit items-center gap-2 text-[18px] leading-7 transition-all hover:gap-3 hover:opacity-80 md:mt-8 md:text-[20px]",
                        LINK_COLOR[i % 6]
                      )}
                    >
                      Learn more
                      <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 md:h-6 md:w-6" aria-hidden />
                    </Link>
                  </div>

                  <div
                    className={cn(
                      "absolute right-4 top-1/2 flex h-[100px] w-[100px] -translate-y-1/2 items-center justify-center rounded-2xl border-2 border-[#191A23] shadow-md transition-transform duration-300 group-hover:scale-105 md:right-6 md:h-[110px] md:w-[110px]",
                      ICON_BOX_BG[i % 6]
                    )}
                  >
                    <Icon
                      className="h-10 w-10 text-[#191A23] md:h-12 md:w-12"
                      strokeWidth={1.75}
                      aria-hidden
                    />
                  </div>
                </div>
              </BlurFade>
            );
          })}
        </div>
      </div>
    </section>
  );
}
