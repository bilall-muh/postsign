import { Scale, Eye, Target } from "lucide-react";

const values = [
  {
    icon: Scale,
    title: "Accountability First",
    desc: "We believe every signed contract deserves follow-through. No obligation should fall through the cracks.",
  },
  {
    icon: Eye,
    title: "Radical Transparency",
    desc: "Everyone — from legal ops to obligation owners — should see what's due, who owns it, and what's at risk.",
  },
  {
    icon: Target,
    title: "Automation with Control",
    desc: "AI handles the heavy lifting, but humans stay in the loop. Full control, zero surprises.",
  },
];

const AboutSection = () => (
  <section id="about" className="py-24 relative">
    <div className="absolute inset-0 opacity-10">
      <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-primary/20 rounded-full blur-[120px]" />
    </div>
    <div className="container relative">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <p className="text-primary font-display font-semibold text-sm uppercase tracking-wider mb-3">About Us</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
            We're on a mission to make contracts <span className="text-gradient">actionable</span>
          </h2>
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              LexaFlow was born from a simple frustration: contracts get signed, filed away, and forgotten. Critical
              obligations, renewal dates, and compliance requirements slip through the cracks — costing companies
              millions.
            </p>
            <p>
              Our team of legal-tech veterans and AI engineers built LexaFlow to bridge the gap between signing and
              execution. We combine cutting-edge AI extraction with human oversight to ensure every contractual
              commitment is tracked, assigned, and fulfilled.
            </p>
          </div>
        </div>
        <div className="space-y-5">
          {values.map((v, i) => (
            <div key={i} className="glass-card p-6 flex gap-4 items-start hover:border-primary/30 transition-colors">
              <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                <v.icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-display font-semibold mb-1">{v.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{v.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default AboutSection;
