import { Github, Linkedin, Mail } from "lucide-react";

export function ContactSection() {
  const contacts = [
    {
      icon: <Github className="w-8 h-8" />,
      label: "GitHub",
      href: "https://github.com/yourusername"
    },
    {
      icon: <Linkedin className="w-8 h-8" />,
      label: "LinkedIn",
      href: "https://linkedin.com/in/yourprofile"
    },
    {
      icon: <Mail className="w-8 h-8" />,
      label: "Email",
      href: "mailto:your-email@gmail.com"
    }
  ];

  return (
    <section id="contact" className="min-h-screen w-full flex items-center justify-center p-8 md:p-12 z-10 relative pointer-events-none">
      <div className="max-w-4xl w-full text-center pointer-events-auto">
        <h2 className="text-4xl md:text-5xl font-black tracking-tight text-foreground text-glow-green mb-6 uppercase">
          Con<span className="text-accent text-glow-purple">tact</span>
        </h2>
        
        <p className="text-lg text-muted-foreground mb-12 font-medium max-w-2xl mx-auto uppercase tracking-widest">
          Transmissions open. Ready for the next mission.
        </p>

        <div className="flex flex-wrap justify-center gap-8">
          {contacts.map((contact, idx) => (
            <a
              key={idx}
              href={contact.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-4 bg-background/50 backdrop-blur-md border border-primary/20 p-8 rounded-lg hover:border-primary/80 transition-all duration-300 hover:-translate-y-2 border-glow group"
            >
              <div className="text-muted-foreground group-hover:text-primary transition-colors group-hover:text-glow-green">
                {contact.icon}
              </div>
              <span className="font-semibold uppercase tracking-widest text-sm text-foreground group-hover:text-primary transition-colors">
                {contact.label}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
