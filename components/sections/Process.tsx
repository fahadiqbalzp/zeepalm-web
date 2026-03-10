"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { motion } from "motion/react";
import { BlurFade } from "@/components/ui/blur-fade";
import { copy } from "@/lib/copy";
import { cn } from "@/lib/utils";

export function Process() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="border-b border-[#191A23] bg-white py-16 md:py-20">
      <div className="mx-auto max-w-[1440px] px-6 md:px-[100px]">
        <BlurFade inView delay={0}>
          <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-start md:gap-10">
          <div className="pill-green shrink-0">
            <h2 className="text-[40px] font-medium leading-[1] text-black">
              {copy.process.title}
            </h2>
          </div>
          <p className="max-w-[580px] text-[18px] leading-[1] text-[#191A23]">
            {copy.process.subtitle}
          </p>
        </div>
        </BlurFade>

        <div className="flex flex-col gap-4">
          {copy.process.steps.map((step, i) => {
            const isOpen = openIndex === i;
            return (
              <BlurFade key={step.number} inView delay={0.05 * (i + 1)}>
              <div
                className={cn(
                  "overflow-hidden rounded-[45px] border-2 border-[#191A23] shadow-[0px_5px_0px_0px_#191A23] transition-[background-color,box-shadow] duration-300 ease-out",
                  isOpen ? "bg-[#B9FF66]" : "bg-white hover:shadow-[0px_6px_0px_0px_#191A23]"
                )}
              >
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-6 px-8 py-6 text-left transition-opacity hover:opacity-90 md:px-14 md:py-8"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-8">
                    <span className="text-[40px] font-medium leading-[1] text-[#191A23] md:text-[60px]">
                      {step.number}
                    </span>
                    <h3 className="text-[20px] font-medium leading-[1] text-[#191A23] md:text-[30px]">
                      {step.title}
                    </h3>
                  </div>
                  <span className="shrink-0 rounded-[14px] border-2 border-[#191A23] bg-white p-3 text-[#191A23] transition-transform duration-200">
                    {isOpen ? (
                      <Minus className="h-6 w-6" aria-hidden />
                    ) : (
                      <Plus className="h-6 w-6" aria-hidden />
                    )}
                  </span>
                </button>
                <div
                  className="grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]"
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                >
                  <div className="min-h-0 overflow-hidden">
                    <div className="border-t-2 border-[#191A23] px-8 pb-8 pt-4 md:px-14 md:pb-12 md:pt-6">
                      <motion.p
                        className="max-w-[800px] text-[18px] leading-[1.4] text-[#191A23]"
                        initial={false}
                        animate={{ opacity: isOpen ? 1 : 0 }}
                        transition={{ duration: 0.25, delay: isOpen ? 0.06 : 0 }}
                      >
                        {step.description}
                      </motion.p>
                    </div>
                  </div>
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
