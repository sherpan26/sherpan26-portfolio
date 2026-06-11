import Atmosphere from "@/components/Atmosphere";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProjectsSection from "@/components/ProjectsSection";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import LeadershipSection from "@/components/LeadershipSection";
import SkillsSection from "@/components/SkillsSection";
import CurrentlyGrowing from "@/components/CurrentlyGrowing";
import UpdatesSection from "@/components/UpdatesSection";
import ConnectSection from "@/components/ConnectSection";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <>
      <Atmosphere />
      <Navbar />
      <main id="main">
        <Hero />
        <ProjectsSection />
        <ExperienceTimeline />
        <LeadershipSection />
        <SkillsSection />
        <CurrentlyGrowing />
        <UpdatesSection />
        <ConnectSection />
      </main>
      <Footer />
    </>
  );
}
