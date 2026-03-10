import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { TrustedBy } from "@/components/sections/TrustedBy";
import { About } from "@/components/sections/About";
import { WhyZeePalm } from "@/components/sections/WhyZeePalm";
import { Services } from "@/components/sections/Services";
import { FinalCta } from "@/components/sections/FinalCta";
import { Work } from "@/components/sections/Work";
import { Process } from "@/components/sections/Process";
import { WhyUs } from "@/components/sections/WhyUs";
import { Testimonials } from "@/components/sections/Testimonials";
import { ContactForm } from "@/components/sections/ContactForm";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <TrustedBy />
        <About />
        <WhyZeePalm />
        <Services />
        <FinalCta />
        <Work />
        <Process />
        <WhyUs />
        <Testimonials />
        <ContactForm />
        <Footer />
      </main>
    </>
  );
}
