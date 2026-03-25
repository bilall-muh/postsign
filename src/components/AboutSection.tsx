import { ScrollReveal } from "@/components/ScrollReveal";
import afzaalPhoto from "@/assets/afzaal.jpeg";
import bilalPhoto from "@/assets/bilal.jpg";

const team = [
  {
    name: "Bilal Muhammad",
    role: "Co-Founder",
    desc: "AI/ML Engineer obsessed with post-signature workflows.",
    photo: bilalPhoto,
  },
  {
    name: "Muhammad Afzaal Afzal",
    role: "Co-Founder",
    desc: "Full-stack developer with 5+ years building SaaS products.",
    photo: afzaalPhoto,
  },
];

const AboutSection = () => (
  <section id="about" className="py-24 bg-secondary">
    <div className="container">
      <ScrollReveal>
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-primary font-display font-semibold text-sm uppercase tracking-widest mb-3">About Us</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4 tracking-tight">Who We Are</h2>
          <p className="text-muted-foreground leading-relaxed">
            PostSign was born from the frustration of watching signed contracts gather dust.
            We build tools that turn contract obligations into trackable, assignable work — so nothing slips through the cracks.
          </p>
        </div>
      </ScrollReveal>

      <div className="max-w-3xl mx-auto">
        <ScrollReveal>
          <p className="text-primary font-display font-semibold text-sm uppercase tracking-widest mb-6 text-center">
            Our Team
          </p>
        </ScrollReveal>
        <div className="grid md:grid-cols-2 gap-8">
          {team.map((member, i) => (
            <ScrollReveal key={i} delay={i * 150}>
              <div className="bg-background rounded-xl border border-border p-8 text-center shadow-sm hover:shadow-md transition-all duration-300 group">
                <div className="w-20 h-20 rounded-full bg-primary/10 border-2 border-primary/30 flex items-center justify-center mx-auto mb-5 group-hover:border-primary/60 transition-colors">
                  <span className="font-display text-2xl font-bold text-primary">{member.initials}</span>
                </div>
                <h3 className="font-display text-xl font-semibold mb-1 tracking-tight">{member.name}</h3>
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
