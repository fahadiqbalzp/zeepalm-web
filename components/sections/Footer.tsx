"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUp } from "lucide-react";
import { copy } from "@/lib/copy";

export function Footer() {
  return (
    <footer className="bg-[#F5F4F0] text-[#191A23]">
      {/* Top: CTA strip */}
      <div className="border-b border-[#191A23]/15">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-6 py-12 md:flex-row md:items-center md:justify-between md:px-[100px] md:py-14">
          <h2 className="text-[32px] font-medium leading-tight text-[#191A23] md:text-[40px]">
            {copy.footer.ctaHeading}
          </h2>
          <div className="flex flex-col items-start gap-4 md:items-end">
            <p className="text-[18px] text-[#191A23]/80">
              {copy.footer.ctaSubline}
            </p>
            <Link
              href="#contact"
              className="rounded-[14px] bg-[#191A23] px-8 py-4 text-[18px] font-medium leading-7 text-white transition-opacity hover:opacity-90"
            >
              {copy.footer.ctaButton}
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom: main footer content */}
      <div className="mx-auto max-w-[1440px] px-6 py-12 md:px-[100px] md:py-16">
        <div className="grid gap-10 md:grid-cols-[1fr_auto_auto_auto] md:gap-12 lg:gap-16">
          {/* Left: logo + company + copyright */}
          <div className="max-w-sm">
            <Link href="/" className="inline-flex items-center" aria-label="Home">
              <Image
                src="/zee-palm-black.png"
                alt={copy.footer.copyright}
                width={160}
                height={48}
                className="h-10 w-auto object-contain object-left"
              />
            </Link>
            <p className="mt-3 text-[15px] leading-relaxed text-[#191A23]/70">
              {copy.footer.tagline}
            </p>
            <p className="mt-6 text-[14px] text-[#191A23]/60">
              © {new Date().getFullYear()} {copy.footer.copyright}
            </p>
          </div>

          {/* Column: main nav */}
          <nav className="flex flex-col gap-3" aria-label="Footer navigation">
            {copy.footer.mainNav.map((link) => (
              <Link
                key={link.href + link.label}
                href={link.href}
                className="text-[15px] text-[#191A23]/75 transition-colors hover:text-[#191A23]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Column: social */}
          <div className="flex flex-col gap-3">
            {copy.footer.social.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[15px] text-[#191A23]/75 transition-colors hover:text-[#191A23]"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Column: legal */}
          <div className="flex flex-col gap-3">
            {copy.footer.legal.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[15px] text-[#191A23]/75 transition-colors hover:text-[#191A23]"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom bar: back to top */}
        <div className="mt-12 flex justify-end border-t border-[#191A23]/15 pt-8">
          <a
            href="#main"
            className="inline-flex items-center gap-2 text-[14px] text-[#191A23]/60 transition-colors hover:text-[#191A23]"
          >
            {copy.footer.backToTop}
            <ArrowUp className="h-4 w-4" aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
