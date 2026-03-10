"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { copy } from "@/lib/copy";

const items = copy.work.items.slice(0, 3);

export function Work() {
  return (
    <section id="work" className="scroll-mt-[72px] border-b border-[#191A23] bg-white py-16 md:py-20">
      <div className="mx-auto max-w-[1440px] px-6 md:px-[100px]">
        <BlurFade inView delay={0}>
          <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-start md:gap-10">
            <div className="pill-green shrink-0">
              <h2 className="text-[40px] font-medium leading-[1] text-black">
                {copy.work.title}
              </h2>
            </div>
            <p className="max-w-[580px] text-[18px] leading-[1] text-[#191A23]">
              {copy.work.subtitle}
            </p>
          </div>
        </BlurFade>

        <div className="grid gap-6 rounded-[45px] border-2 border-[#191A23] bg-[#191A23] shadow-[0px_5px_0px_0px_#191A23] md:grid-cols-3">
          {items.map((item, i) => (
            <BlurFade key={item.name} inView delay={0.08 * (i + 1)}>
              <div
                className={`group flex flex-col gap-5 px-6 py-8 transition-colors md:px-10 md:py-12 ${i < 2 ? "md:border-r border-white/20" : ""}`}
              >
                {"image" in item && item.image && (
                  <div className="relative aspect-video w-full overflow-hidden rounded-2xl transition-transform duration-300 group-hover:scale-[1.02]">
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                )}
                <p className="text-[18px] leading-[1] text-white">
                  {item.outcome}
                </p>
                <Link
                  href={item.href}
                  className="inline-flex w-fit items-center gap-3 text-[20px] leading-7 text-[#B9FF66] transition-all hover:gap-4 hover:opacity-90"
                >
                  Learn more
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden />
                </Link>
              </div>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
