import { PortfolioScene } from "@/components/3d/PortfolioScene";
import { OverlayUI } from "@/components/OverlayUI";

const Index = () => {
  return (
    <div className="relative h-screen w-screen overflow-hidden bg-background">
      <PortfolioScene />
      <OverlayUI />
    </div>
  );
};

export default Index;
