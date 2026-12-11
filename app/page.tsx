import BootSequence from "@/components/BootSequence";
import RevealObserver from "@/components/RevealObserver";
import Masthead from "@/components/Masthead";
import Hero from "@/components/Hero";
import DayMonitor from "@/components/DayMonitor";
import SacredTimeline from "@/components/SacredTimeline";
import InfinityStones from "@/components/InfinityStones";
import Abilities from "@/components/Abilities";
import CaseFiles from "@/components/CaseFiles";
import Commendations from "@/components/Commendations";
import TimeDoor from "@/components/TimeDoor";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <BootSequence />
      <RevealObserver />
      <Masthead />
      <main>
        <Hero />
        <DayMonitor />
        <SacredTimeline />
        <InfinityStones />
        <Abilities />
        <CaseFiles />
        <Commendations />
        <TimeDoor />
      </main>
      <Footer />
    </>
  );
}
