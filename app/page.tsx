import { Hero } from "@/components/landing/Hero";
import { StatsBar } from "@/components/landing/StatsBar";
import { Conditions } from "@/components/landing/Conditions";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { Services } from "@/components/landing/Services";
import { Doctors } from "@/components/landing/Doctors";
import { Testimonials } from "@/components/landing/Testimonials";
import { Faq } from "@/components/landing/Faq";
import { FinalCta } from "@/components/landing/FinalCta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsBar />
      <Conditions />
      <HowItWorks />
      <Services />
      <Doctors />
      <Testimonials />
      <Faq />
      <FinalCta />
    </>
  );
}
