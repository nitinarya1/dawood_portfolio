import RevealObserver from "@/components/RevealObserver";
import Masthead from "@/components/Masthead";
import Hero from "@/components/Hero";
import DayTimelines from "@/components/DayTimelines";
import CareerTimeline from "@/components/CareerTimeline";
import Services from "@/components/Services";
import Skills from "@/components/Skills";
import CaseFiles from "@/components/CaseFiles";
import Awards from "@/components/Awards";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <RevealObserver />
      <Masthead />
      <main>
        <Hero />
        <DayTimelines />
        <CareerTimeline />
        <Services />
        <Skills />
        <CaseFiles />
        <Awards />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
