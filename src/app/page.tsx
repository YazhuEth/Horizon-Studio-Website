import Hero from "@/sections/Hero";
import NextSection from "@/sections/NextSection";
import WhatWeDo from "@/sections/WhatWeDo";
import Process from "@/sections/Process";
import Team from "@/sections/Team";
import ScrollNavbar from "@/components/layout/ScrollNavbar";
import FAQ from "@/sections/faq/FAQ";
import Contact from "@/sections/contact/Contact";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <NextSection />
      <WhatWeDo />
      <Process />
      <Team />
      <FAQ />
      <Contact />
      <Footer />
      <ScrollNavbar />
    </main>
  );
}
