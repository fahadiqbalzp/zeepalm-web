"use client";

import Image from "next/image";
import { BlurFade } from "@/components/ui/blur-fade";
import { copy } from "@/lib/copy";

export function WhyUs() {
  return (
    <section id="team" className="scroll-mt-[72px] border-b border-[#191A23] bg-white py-16 md:py-20">
      <div className="mx-auto max-w-[1440px] px-6 md:px-[100px]">
        <BlurFade inView delay={0}>
          <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-start md:gap-10">
            <div className="pill-green shrink-0">
              <h2 className="text-[40px] font-medium leading-[1] text-black">
                {copy.whyUs.title}
              </h2>
            </div>
            <p className="max-w-[580px] text-[18px] leading-[1] text-[#191A23]">
              {copy.whyUs.subtitle}
            </p>
          </div>
        </BlurFade>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {copy.whyUs.items.map((item, i) => (
            <BlurFade key={item.title} inView delay={0.06 * (i + 1)}>
            <div
              className="group overflow-hidden rounded-[45px] border-2 border-[#191A23] bg-[#F3F3F3] shadow-[0px_5px_0px_0px_#191A23] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0px_8px_0px_0px_#191A23]"
            >
              {"image" in item && item.image && (
                <div className="relative aspect-square w-full overflow-hidden">
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>
              )}
              <div className="p-8">
                <h3 className="text-[20px] font-medium leading-[1] text-[#191A23] md:text-[30px]">
                  {item.title}
                </h3>
                <p className="mt-4 text-[18px] leading-[1.4] text-[#191A23]">
                  {item.description}
                </p>
              </div>
            </div>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
