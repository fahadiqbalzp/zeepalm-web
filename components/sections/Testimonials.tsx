"use client";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { BlurFade } from "@/components/ui/blur-fade";
import { copy } from "@/lib/copy";

export function Testimonials() {
  return (
    <section className="scroll-mt-[72px] border-b border-[#191A23] bg-white py-16 md:py-20">
      <div className="mx-auto max-w-[1440px] px-6 md:px-[100px]">
        <BlurFade inView delay={0}>
          <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-start md:gap-10">
          <div className="pill-green shrink-0">
            <h2 className="text-[40px] font-medium leading-[1] text-black">
              {copy.testimonials.title}
            </h2>
          </div>
          <p className="max-w-[580px] text-[18px] leading-[1] text-[#191A23]">
            {copy.testimonials.subtitle}
          </p>
        </div>
        </BlurFade>

        <BlurFade inView delay={0.1}>
        <div className="relative">
          <Carousel opts={{ align: "start", loop: true }} className="w-full">
            <CarouselContent className="-ml-4">
              {copy.testimonials.items.map((item) => (
                <CarouselItem key={item.name} className="pl-4 md:basis-1/2 lg:basis-1/3">
                  <div className="rounded-[45px] border-2 border-[#191A23] bg-[#191A23] p-8 shadow-[0px_5px_0px_0px_#191A23] transition-shadow md:p-10 hover:shadow-[0px_6px_0px_0px_#191A23]">
                    <p className="text-[18px] leading-[1.4] text-white">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                    <p className="mt-4 font-medium text-white">{item.name}</p>
                    <p className="text-[16px] text-white/80">
                      {item.role}, {item.company}
                    </p>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="border-2 border-[#191A23] bg-white text-[#191A23] transition-transform hover:scale-105 hover:bg-[#F3F3F3]" />
            <CarouselNext className="border-2 border-[#191A23] bg-white text-[#191A23] transition-transform hover:scale-105 hover:bg-[#F3F3F3]" />
          </Carousel>
        </div>
        </BlurFade>
      </div>
    </section>
  );
}
