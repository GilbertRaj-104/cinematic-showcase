import { ExternalLink, Github } from "lucide-react";

export function ProjectsSection() {
  const projects = [
    {
      title: "Salary Insight AI",
      description: "An AI-powered tool to analyze and predict salary trends based on industry data and user profiles.",
      github: "https://github.com/yourusername/salary-insight-ai",
      demo: null
    },
    {
      title: "Portfolio Website",
      description: "A 3D cinematic developer portfolio with smooth animations and interactive floating elements.",
      github: null,
      demo: "https://your-portfolio-link.com"
    }
  ];

  return (
    <section id="projects" className="min-h-screen w-full flex items-center justify-center p-8 md:p-12 z-10 relative pointer-events-none">
      <div className="max-w-6xl w-full pointer-events-auto">
        <h2 className="text-4xl md:text-5xl font-black tracking-tight text-foreground text-glow-green mb-12 uppercase">
          Pro<span className="text-accent text-glow-purple">jects</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div 
              key={idx} 
              className="bg-background/50 backdrop-blur-md border border-primary/20 rounded-lg p-6 hover:border-primary/50 transition-colors duration-300 border-glow relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <h3 className="text-2xl font-bold text-foreground mb-3 font-orbitron">{project.title}</h3>
              <p className="text-muted-foreground mb-6 font-medium text-lg leading-relaxed">
                {project.description}
              </p>
              
              <div className="flex gap-4 mt-auto relative z-10">
                {project.github && (
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground hover:text-primary transition-colors hover:text-glow-green"
                  >
                    <Github className="w-5 h-5" />
                    GitHub
                  </a>
                )}
                {project.demo && (
                  <a 
                    href={project.demo} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground hover:text-accent transition-colors hover:text-glow-purple"
                  >
                    <ExternalLink className="w-5 h-5" />
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
