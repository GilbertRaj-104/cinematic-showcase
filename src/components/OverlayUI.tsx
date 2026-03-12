export function OverlayUI() {
  return (
    <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between p-8 md:p-12">
      {/* Top */}
      <div className="flex items-start justify-between">
        <div className="animate-fade-in">
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground">
            Creative <span className="text-primary">Portfolio</span>
          </h1>
          <p className="mt-2 text-sm md:text-base text-muted-foreground max-w-md">
            3D Modeling · Rigging · Animation · Visual Effects
          </p>
        </div>
        <div className="hidden md:flex gap-6 text-sm text-muted-foreground pointer-events-auto">
          <span className="hover:text-primary transition-colors cursor-pointer">Work</span>
          <span className="hover:text-primary transition-colors cursor-pointer">About</span>
          <span className="hover:text-primary transition-colors cursor-pointer">Contact</span>
        </div>
      </div>

      {/* Bottom */}
      <div className="flex items-end justify-between">
        <p className="text-xs text-muted-foreground/50">
          Move your mouse to explore
        </p>
        <div className="flex flex-col items-end gap-1">
          <div className="h-12 w-px bg-gradient-to-b from-transparent via-primary to-transparent" />
          <span className="text-[10px] text-muted-foreground/40 tracking-widest uppercase">Scroll</span>
        </div>
      </div>
    </div>
  );
}
