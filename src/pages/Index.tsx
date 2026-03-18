import { PortfolioScene } from "@/components/3d/PortfolioScene";
import { OverlayUI } from "@/components/OverlayUI";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ContactSection } from "@/components/ContactSection";

const Index = () => {
  return (
    <div className="relative w-full bg-background overflow-x-hidden">
      <div className="fixed inset-0 z-0">
        <PortfolioScene />
      </div>
      <div className="relative z-10 w-full pointer-events-none">
        <section className="h-screen w-full relative">
          <OverlayUI />
        </section>
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />
      </div>
    </div>
  );
};

export default Index;
