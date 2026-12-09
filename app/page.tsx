import BootLoader from "@/components/BootLoader";
import MultiverseCanvas from "@/components/MultiverseCanvas";
import Cursor from "@/components/Cursor";
import Navbar from "@/components/Navbar";
import ScrollRail from "@/components/ScrollRail";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Stats from "@/components/Stats";
import DayTimelines from "@/components/DayTimelines";
import CareerTimeline from "@/components/CareerTimeline";
import Services from "@/components/Services";
import SkillsOrbit from "@/components/SkillsOrbit";
import CaseFiles from "@/components/CaseFiles";
import Awards from "@/components/Awards";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <>
      <BootLoader />
      <MultiverseCanvas />
      <div className="fx-noise" aria-hidden />
      <div className="fx-scan" aria-hidden />
      <div className="fx-vignette" aria-hidden />
      <Cursor />
      <ScrollRail />
      <Navbar />
      <main>
        <Hero />
        <Marquee items={profile.roles} />
        <Marquee items={["Prime timeline", "9 to 5", "Branch timeline", "After hours", "Multiverse of work"]} reverse />
        <Stats />
        <DayTimelines />
        <CareerTimeline />
        <Services />
        <SkillsOrbit />
        <CaseFiles />
        <Awards />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
