import AboutSection from "@/components/about/about-section";
import ContactSection from "@/components/Contact/ContactSection";
import ExperienceSection from "@/components/Experience/ExperienceSection";
import { Footer } from "@/components/footer/Footer";
import Hero from "@/components/hero";
import Navbar from "@/components/navbar";
import { ProjectsSection } from "@/components/projects/projects-section";
import SkillsSection from "@/components/skills/SkillsSections";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <AboutSection />
      <ExperienceSection />
      <SkillsSection />
       <main>
      <ProjectsSection />
    </main>
      <ContactSection />
      <Footer />
    </main>
  );
}
