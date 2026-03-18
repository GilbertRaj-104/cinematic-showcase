export function SkillsSection() {
  const skills = [
    { category: "Languages", items: ["TypeScript", "JavaScript", "Python", "C#", "C++"] },
    { category: "Frontend", items: ["React", "Next.js", "Three.js", "Tailwind CSS", "HTML/CSS"] },
    { category: "Backend", items: ["Node.js", "Express", "PostgreSQL", "MongoDB"] },
    { category: "Tools", items: ["Git", "Docker", "Figma", "Unity", "Unreal Engine"] },
  ];

  return (
    <section id="skills" className="min-h-screen w-full flex items-center justify-center p-8 md:p-12 z-10 relative pointer-events-none">
      <div className="max-w-6xl w-full">
        <h2 className="text-4xl md:text-5xl font-black tracking-tight text-foreground text-glow-green mb-12 uppercase md:text-right">
          Sk<span className="text-accent text-glow-purple">ills</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pointer-events-auto">
          {skills.map((skillGroup, idx) => (
            <div 
              key={idx} 
              className="bg-background/50 backdrop-blur-md border border-primary/20 rounded-lg p-6 hover:border-primary/50 transition-colors duration-300 border-glow"
            >
              <h3 className="text-xl font-bold text-primary mb-4 uppercase tracking-widest text-glow-green font-orbitron">{skillGroup.category}</h3>
              <ul className="space-y-3">
                {skillGroup.items.map((skill, sIdx) => (
                  <li key={sIdx} className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors font-medium relative z-10">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse shrink-0" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
