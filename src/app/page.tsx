import Navbar from "@/components/Navbar";
import HeroSection from "@/components/home/HeroSection";
import ExperienceSection from "@/components/home/ExperienceSection";
import CapabilitiesSection from "@/components/home/CapabilitiesSection";
import ProjectsSection from "@/components/home/ProjectsSection";
import CredentialsSection from "@/components/home/CredentialsSection";
import ContactFooter from "@/components/home/ContactFooter";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Navbar />
      <main>
        <HeroSection />
        <ExperienceSection />
        <CapabilitiesSection />
        <ProjectsSection />
        <CredentialsSection />
        <ContactFooter />
      </main>
    </div>
  );
}
