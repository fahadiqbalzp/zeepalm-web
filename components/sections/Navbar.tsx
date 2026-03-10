"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Menu, X, Linkedin, Twitter, Github } from "lucide-react";
import { copy } from "@/lib/copy";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navContent = (
    <nav className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-6 transition-shadow duration-300 md:px-[100px]">
      <Link
        href="/"
        className="flex items-center gap-2 transition-opacity hover:opacity-90"
        aria-label="Home"
      >
        <Image
          src="/zee-palm-black.png"
          alt={copy.siteName}
          width={140}
          height={40}
          className="h-9 w-auto object-contain object-left"
          priority
        />
      </Link>

      <div className="hidden items-center gap-12 md:flex">
        {copy.nav.links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="relative text-[18px] font-medium leading-7 text-[#191A23] transition-colors hover:text-[#191A23]/80 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-[#B9FF66] after:transition-[width] hover:after:w-full"
          >
            {link.label}
          </Link>
        ))}
      </div>

      <div className="hidden items-center gap-6 md:flex">
        <div className="flex items-center gap-4">
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#191A23] transition-colors hover:text-[#B9FF66]"
            aria-label="LinkedIn"
          >
            <Linkedin className="h-5 w-5" />
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#191A23] transition-colors hover:text-[#B9FF66]"
            aria-label="Twitter"
          >
            <Twitter className="h-5 w-5" />
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#191A23] transition-colors hover:text-[#B9FF66]"
            aria-label="GitHub"
          >
            <Github className="h-5 w-5" />
          </a>
        </div>
        <Link
          href="#contact"
          className="rounded-[14px] border-2 border-[#191A23] px-8 py-3.5 text-center text-[18px] font-medium leading-7 text-[#191A23] transition-all hover:bg-[#191A23] hover:text-white"
        >
          {copy.nav.cta}
        </Link>
      </div>

      <button
        type="button"
        className="rounded-lg p-2.5 text-[#191A23] transition-colors hover:bg-[#F3F3F3] md:hidden"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"}
      >
        {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>
    </nav>
  );

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b border-[#191A23] bg-white transition-shadow duration-300",
        scrolled && "shadow-md"
      )}
    >
      {navContent}

      <div
        className={cn(
          "overflow-hidden border-t border-[#191A23] bg-white transition-all duration-300 ease-out md:hidden",
          open ? "max-h-[320px] opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="flex flex-col gap-1 px-6 py-4">
          {copy.nav.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-4 py-3 text-[18px] font-medium text-[#191A23] transition-colors hover:bg-[#F3F3F3]"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-4 flex gap-4 border-t border-[#191A23]/20 pt-4">
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-2 text-[#191A23]" aria-label="LinkedIn">
              <Linkedin className="h-5 w-5" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-2 text-[#191A23]" aria-label="Twitter">
              <Twitter className="h-5 w-5" />
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="p-2 text-[#191A23]" aria-label="GitHub">
              <Github className="h-5 w-5" />
            </a>
          </div>
          <Link
            href="#contact"
            className="mt-3 rounded-[14px] border-2 border-[#191A23] px-6 py-3.5 text-center text-[18px] font-medium"
            onClick={() => setOpen(false)}
          >
            {copy.nav.cta}
          </Link>
        </div>
      </div>
    </header>
  );
}
