import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Marquee } from "@/components/marquee";
import { About } from "@/components/about";
import { Programs } from "@/components/programs";
import { WhyChooseUs } from "@/components/why-choose-us";
import { Trainers } from "@/components/trainers";
import { Membership } from "@/components/membership";
import { FreeTrial } from "@/components/free-trial";
import { Bmi } from "@/components/bmi";
import { Facilities } from "@/components/facilities";
import { Gallery } from "@/components/gallery";
import { Testimonials } from "@/components/testimonials";
import { Faq } from "@/components/faq";
import { Contact } from "@/components/contact";
import { FinalCta } from "@/components/final-cta";
import { Footer } from "@/components/footer";
import { MobileActionBar } from "@/components/mobile-action-bar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Marquee />
        <About />
        <Programs />
        <WhyChooseUs />
        <Trainers />
        <Membership />
        <FreeTrial />
        <Bmi />
        <Facilities />
        <Gallery />
        <Testimonials />
        <Faq />
        <Contact />
        <FinalCta />
      </main>
      <Footer />
      <MobileActionBar />
    </>
  );
}
