"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getLobeIconCDN } from "@lobehub/icons";
import { BlurFade } from "@/components/ui/blur-fade";
import { copy } from "@/lib/copy";

export function About() {
  return (
    <section id="about" className="scroll-mt-[72px] border-b border-[#191A23] bg-white py-16 md:py-20">
      <div className="mx-auto max-w-[1440px] px-6 md:px-[100px]">
        {/* Intro: title + copy + CTA */}
        <BlurFade inView delay={0}>
          <div className="mb-14 max-w-[720px]">
            <div className="pill-green mb-6 inline-block">
              <h2 className="text-[32px] font-medium leading-[1.1] text-black md:text-[40px]">
                {copy.about.title}
              </h2>
            </div>
            <p className="mb-6 text-[18px] leading-[1.5] text-[#191A23] md:text-[20px]">
              {copy.about.subtitle}
            </p>
            <p className="mb-8 text-[18px] leading-[1.5] text-[#191A23]/90">
              {copy.about.body}
            </p>
            <Link
              href={copy.about.ctaHref}
              className="group inline-flex w-fit items-center gap-2 rounded-[14px] border-2 border-[#191A23] bg-white px-8 py-4 text-[18px] font-medium leading-7 text-[#191A23] transition-all hover:bg-[#191A23] hover:text-white md:px-10 md:py-5 md:text-[20px]"
            >
              {copy.about.cta}
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </div>
        </BlurFade>

        {/* Brands using Flutter – grid with @lobehub/icons (CDN SVGs) */}
        <BlurFade inView delay={0.06}>
          <p className="mb-8 text-[14px] font-medium uppercase tracking-widest text-[#191A23]/70">
            {copy.about.brandsTitle}
          </p>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 md:gap-6">
            {copy.about.brands.map((brand, i) => {
              const logoUrl = getLobeIconCDN(brand.provider, {
                format: "svg",
                type: "color",
                cdn: "github",
              });
              return (
                <BlurFade key={brand.name} inView delay={0.03 * (i + 1)}>
                  <div
                    className="group flex h-24 items-center justify-center rounded-[45px] border-2 border-[#191A23] bg-[#F3F3F3] p-6 shadow-[0px_5px_0px_0px_#191A23] transition-all hover:-translate-y-0.5 hover:bg-white hover:shadow-[0px_8px_0px_0px_#191A23]"
                    title={brand.name}
                  >
                    <img
                      src={logoUrl}
                      alt={brand.name}
                      className="h-10 w-auto max-h-12 object-contain opacity-90 transition-opacity group-hover:opacity-100"
                    />
                  </div>
                </BlurFade>
              );
            })}
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
