import { toast } from "sonner";

export function OverlayUI() {
  const handleNavClick = (section: string) => {
    const element = document.getElementById(section.toLowerCase());
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      toast(`${section} section coming soon!`, {
        description: "This section is under development.",
      });
    }
  };

  return (
    <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between p-8 md:p-12">
      {/* Top */}
      <div className="flex items-start justify-between">
        <div className="animate-fade-in">
          <div className="flex items-center gap-4 mb-4">
            <img src="/logo.png" alt="Logo" className="w-12 h-12 md:w-16 md:h-16 rounded-lg shadow-lg border border-primary/20" />
            <div>
              <div className="flex items-center gap-3 mb-1">
                <div className="h-3 w-3 rounded-full bg-primary animate-pulse" />
                <span className="text-xs uppercase tracking-[0.3em] text-primary font-semibold">Online</span>
              </div>
              <h1 className="text-3xl md:text-5xl font-black tracking-tight text-foreground text-glow-green leading-tight">
                PLAYER<span className="text-accent text-glow-purple">ONE</span>
              </h1>
            </div>
          </div>
          <p className="mt-2 text-sm md:text-lg text-muted-foreground max-w-md uppercase tracking-widest font-medium">
            Game Dev · 3D Art · Level Design · FX
          </p>
          <div className="mt-4 h-px w-32 bg-gradient-to-r from-primary via-accent to-transparent" />
        </div>
        <nav className="hidden md:flex flex-col gap-3 text-sm uppercase tracking-[0.2em] font-semibold pointer-events-auto">
          {["Projects", "Skills", "Contact"].map((item) => (
            <button
              key={item}
              onClick={() => handleNavClick(item)}
              className="text-muted-foreground hover:text-primary transition-colors cursor-pointer border-r-2 border-transparent hover:border-primary pr-4 text-right bg-transparent"
            >
              {item}
            </button>
          ))}
        </nav>
      </div>

      {/* Bottom */}
      <div className="flex items-end justify-between">
        <div className="flex items-center gap-2">
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-4 w-1 bg-primary/60 rounded-full" style={{ height: `${8 + Math.random() * 12}px`, animationDelay: `${i * 0.1}s` }} />
            ))}
          </div>
          <p className="text-xs text-muted-foreground/60 uppercase tracking-widest">
            Move mouse to explore
          </p>
        </div>
        <div className="hidden md:block text-xs text-muted-foreground/40 font-mono">
          FPS: 60 | v1.0.0
        </div>
      </div>
    </div>
  );
}
