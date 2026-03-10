import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "ZP | Flutter App Development Agency",
  description:
    "We design and build Flutter apps that users love. One codebase for iOS, Android, and web. Talk to our experts.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${spaceGrotesk.variable} font-sans antialiased bg-white text-[#191A23]`}
      >
        <a
          href="#main"
          className="absolute left-4 top-4 z-[100] -translate-x-[9999px] rounded-[14px] bg-[#191A23] px-4 py-2 text-white transition-all focus:translate-x-0 focus:outline-none focus:ring-2 focus:ring-[#191A23]"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
