"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { BlurFade } from "@/components/ui/blur-fade";
import { copy } from "@/lib/copy";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="scroll-mt-[72px] border-b border-[#191A23] bg-white py-16 md:py-20">
      <div className="mx-auto max-w-[1440px] px-6 md:px-[100px]">
        <BlurFade inView delay={0}>
          <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-start md:gap-10">
          <div className="pill-green shrink-0">
            <h2 className="text-[40px] font-medium leading-[1] text-black">
              {copy.contactForm.title}
            </h2>
          </div>
          <p className="max-w-[580px] text-[18px] leading-[1] text-[#191A23]">
            {copy.contactForm.subtitle}
          </p>
        </div>
        </BlurFade>

        <BlurFade inView delay={0.1}>
        <div className="rounded-[45px] border-2 border-[#191A23] bg-[#F3F3F3] p-8 shadow-[0px_5px_0px_0px_#191A23] transition-shadow md:p-12 hover:shadow-[0px_6px_0px_0px_#191A23]">
          <form
            className="flex flex-col gap-6"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-[18px] font-normal text-[#191A23]">
                  Name
                </Label>
                <Input
                  id="name"
                  name="name"
                  placeholder={copy.contactForm.placeholderName}
                  className="rounded-[14px] border-2 border-[#191A23] bg-white text-[#191A23] placeholder:text-[#191A23]/60"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="text-[18px] font-normal text-[#191A23]">
                  Email
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder={copy.contactForm.placeholderEmail}
                  className="rounded-[14px] border-2 border-[#191A23] bg-white text-[#191A23] placeholder:text-[#191A23]/60"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="message" className="text-[18px] font-normal text-[#191A23]">
                Message
              </Label>
              <Textarea
                id="message"
                name="message"
                placeholder={copy.contactForm.placeholderMessage}
                rows={5}
                className="rounded-[14px] border-2 border-[#191A23] bg-white resize-none text-[#191A23] placeholder:text-[#191A23]/60"
                required
              />
            </div>
            <button
              type="submit"
              className="w-fit rounded-[14px] bg-[#191A23] px-[35px] py-5 text-[20px] leading-7 text-white shadow-[0px_4px_0px_0px_#0d0e12] transition-all hover:-translate-y-0.5 hover:shadow-[0px_6px_0px_0px_#0d0e12] hover:opacity-95"
            >
              {sent ? "Thanks — we'll be in touch" : copy.contactForm.submit}
            </button>
          </form>

          <div className="mt-10 border-t-2 border-[#191A23] pt-8">
            {copy.contactForm.team.map((t) => (
              <div key={t.email} className="flex flex-wrap items-baseline gap-2">
                <span className="font-medium text-[#191A23]">{t.name}</span>
                <a href={`mailto:${t.email}`} className="text-[#B9FF66] hover:opacity-90">
                  {t.label}
                </a>
              </div>
            ))}
          </div>
        </div>
        </BlurFade>
      </div>
    </section>
  );
}
