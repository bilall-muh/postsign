import { ScrollReveal } from "@/components/ScrollReveal";

const team = [
  {
    name: "Bilal Muhammad",
    role: "Co-Founder & CEO",
    desc: "AI/ML Engineer obsessed with post-signature workflows.",
    initials: "BM",
  },
  {
    name: "Muhammad Afzaal Afzal",
    role: "Co-Founder & CTO",
    desc: "Full-stack developer with 5+ years building SaaS products.",
    initials: "MA",
  },
];

const AboutSection = () => (
  <section id="about" className="py-24">
    <div className="container">
      <ScrollReveal>
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-primary font-display font-semibold text-sm uppercase tracking-wider mb-3">About Us</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Who We Are</h2>
          <p className="text-muted-foreground leading-relaxed">
            PostSign was born from the frustration of watching signed contracts gather dust.
            We build tools that turn contract obligations into trackable, assignable work — so nothing slips through the cracks.
          </p>
        </div>
      </ScrollReveal>

      <div className="max-w-3xl mx-auto">
        <ScrollReveal>
          <p className="text-primary font-display font-semibold text-sm uppercase tracking-wider mb-6 text-center">
            Our Team
          </p>
        </ScrollReveal>
        <div className="grid md:grid-cols-2 gap-8">
          {team.map((member, i) => (
            <ScrollReveal key={i} delay={i * 150}>
              <div className="glass-card p-8 text-center hover:border-primary/30 transition-all duration-300 group">
                <div className="w-20 h-20 rounded-full bg-primary/10 border-2 border-primary/30 flex items-center justify-center mx-auto mb-5 group-hover:border-primary/60 transition-colors">
                  <span className="font-display text-2xl font-bold text-primary">{member.initials}</span>
                </div>
                <h3 className="font-display text-xl font-semibold mb-1">{member.name}</h3>
                <p className="text-primary text-sm font-medium mb-3">{member.role}</p>
                <p className="text-muted-foreground text-sm leading-relaxed">{member.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default AboutSection;
