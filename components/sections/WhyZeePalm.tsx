"use client";

import Image from "next/image";
import {
  Zap,
  Building2,
  Layers,
  GraduationCap,
  Award,
  Compass,
  type LucideIcon,
} from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { copy } from "@/lib/copy";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<string, LucideIcon> = {
  Zap,
  Building2,
  Layers,
  GraduationCap,
  Award,
  Compass,
};

const CARD_BG = [
  "bg-[#F3F3F3]",
  "bg-[#B9FF66]",
  "bg-[#191A23]",
  "bg-[#F3F3F3]",
  "bg-[#B9FF66]",
  "bg-[#191A23]",
] as const;

const CARD_TEXT = [
  "text-[#191A23]",
  "text-[#191A23]",
  "text-white",
  "text-[#191A23]",
  "text-[#191A23]",
  "text-white",
] as const;

const TITLE_PILL = [
  "bg-[#B9FF66] text-black",
  "bg-white text-black",
  "bg-white text-black",
  "bg-[#B9FF66] text-black",
  "bg-white text-black",
  "bg-[#B9FF66] text-black",
] as const;

export function WhyZeePalm() {
  return (
    <section
      id="why-zee-palm"
      className="scroll-mt-[72px] relative overflow-hidden border-b border-[#191A23] bg-[#FAFAFA] py-20 md:py-28"
    >
      {/* Subtle background gradient */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(185,255,102,0.12) 0%, transparent 50%)",
        }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-[1440px] px-6 md:px-[100px]">
        {/* Header */}
        <BlurFade inView delay={0}>
          <div className="mb-6 flex flex-col gap-3 md:mb-10">
            <span className="pill-green inline-block w-fit text-[18px] font-medium md:text-[20px]">
              {copy.whyZeePalm.title}
            </span>
            <h2 className="text-[36px] font-medium leading-[1.1] tracking-tight text-[#191A23] md:text-[48px] lg:text-[56px]">
              {copy.whyZeePalm.subtitle}
            </h2>
          </div>
        </BlurFade>

        {/* Cards grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-8">
          {copy.whyZeePalm.items.map((item, i) => {
            const Icon = ICON_MAP[item.icon] ?? Zap;
            const isFeatured = "featured" in item && item.featured;
            return (
              <BlurFade key={item.title} inView delay={0.05 * (i + 1)}>
                <div
                  className={cn(
                    "group relative overflow-hidden rounded-[45px] border-2 border-[#191A23] shadow-[0px_5px_0px_0px_#191A23] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0px_8px_0px_0px_#191A23]",
                    CARD_BG[i % 6],
                    isFeatured && "sm:col-span-2"
                  )}
                >
                  {/* Optional image strip at top */}
                  {item.image && (
                    <div className="relative h-32 w-full overflow-hidden md:h-40">
                      <Image
                        src={item.image}
                        alt=""
                        fill
                        className="object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"
                        aria-hidden
                      />
                      <div className="absolute bottom-4 left-6 flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-[#191A23] bg-white/95 shadow-md">
                        <Icon
                          className="h-6 w-6 text-[#191A23]"
                          strokeWidth={1.75}
                          aria-hidden
                        />
                      </div>
                    </div>
                  )}
                  <div className="flex flex-col gap-4 p-6 md:p-8 md:gap-5">
                    <div
                      className={cn(
                        "inline-flex w-fit items-center gap-2 rounded-[7px] px-3 py-1.5",
                        TITLE_PILL[i % 6]
                      )}
                    >
                      <span className="text-[14px] font-medium opacity-80 md:text-[16px]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="text-[20px] font-medium leading-tight text-[#191A23] md:text-[24px]">
                        {item.title}
                      </h3>
                    </div>
                    <p
                      className={cn(
                        "max-w-[520px] text-[16px] leading-[1.5] md:text-[18px]",
                        CARD_TEXT[i % 6],
                        i % 6 === 2 || i % 6 === 5 ? "text-white/90" : "opacity-90"
                      )}
                    >
                      {item.description}
                    </p>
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
