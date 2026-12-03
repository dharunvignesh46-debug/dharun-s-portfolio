import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { EducationSection } from "@/components/EducationSection";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { LearningJourneySection } from "@/components/LearningJourneySection";
import { Navbar } from "@/components/Navbar";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsSection } from "@/components/SkillsSection";
import { SpaceBackgroundCanvas } from "@/components/SpaceBackgroundCanvas";
import { SpaceSection } from "@/components/SpaceSection";

export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <SpaceBackgroundCanvas />
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <EducationSection />
        <SkillsSection />
        <ProjectsSection />
        <SpaceSection />
        <LearningJourneySection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
