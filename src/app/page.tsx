import Navbar from "@/components/Navbar";
import HeroSection from "@/components/home/HeroSection";
import CapabilitiesSection from "@/components/home/CapabilitiesSection";
import ProjectsSection from "@/components/home/ProjectsSection";
import ExperienceSection from "@/components/home/ExperienceSection";
import CredentialsSection from "@/components/home/CredentialsSection";
import ContactFooter from "@/components/home/ContactFooter";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Navbar />
      <main>
        <HeroSection />
        <CapabilitiesSection />
        <ProjectsSection />
        <ExperienceSection />
        <CredentialsSection />
        <ContactFooter />
      </main>
    </div>
  );
}
