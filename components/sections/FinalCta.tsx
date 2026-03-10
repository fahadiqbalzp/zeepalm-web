"use client";

import Image from "next/image";
import Link from "next/link";
import { BlurFade } from "@/components/ui/blur-fade";
import { copy } from "@/lib/copy";

const CTA_IMAGE =
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop";

export function FinalCta() {
  return (
    <section className="border-b border-[#191A23] bg-white py-16 md:py-20">
      <div className="mx-auto max-w-[1440px] px-6 md:px-[100px]">
        <BlurFade inView>
          <div className="flex flex-col overflow-hidden rounded-[45px] border-2 border-[#191A23] bg-[#F3F3F3] shadow-[0px_5px_0px_0px_#191A23] transition-shadow duration-300 hover:shadow-[0px_8px_0px_0px_#191A23] md:flex-row md:items-center md:justify-between">
            <div className="flex flex-col gap-6 p-10 md:p-16 md:pr-8">
              <h2 className="max-w-[500px] text-[30px] font-medium leading-[1] text-[#191A23]">
                {copy.finalCta.title}
              </h2>
              <p className="max-w-[500px] text-[18px] leading-[1] text-[#191A23]">
                {copy.finalCta.subline}
              </p>
              <Link
                href={copy.finalCta.href}
                className="w-fit rounded-[14px] bg-[#191A23] px-[35px] py-5 text-center text-[20px] leading-7 text-white shadow-[0px_4px_0px_0px_#0d0e12] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0px_6px_0px_0px_#0d0e12]"
              >
                {copy.finalCta.cta}
              </Link>
            </div>
            <div className="relative hidden h-[280px] flex-1 overflow-hidden md:block lg:h-[340px]">
              <Image
                src={CTA_IMAGE}
                alt=""
                fill
                className="object-cover object-right transition-transform duration-500 hover:scale-105"
                sizes="(max-width: 768px) 0px, 50vw"
              />
            </div>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
