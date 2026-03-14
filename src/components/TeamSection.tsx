import { Linkedin } from "lucide-react";

const team = [
  {
    name: "Bilal Muhammad",
    role: "Co-Founder & CEO",
    bio: "AI/ML Engineer with a passion for intelligent automation. Obsessed with post-signature workflows.",
    initials: "BM",
  },
  {
    name: "Muhammad Afzaal Afzal",
    role: "Co-Founder & CTO",
    bio: "Full-stack developer with 5+ years building SaaS products that scale.",
    initials: "MA",
  },
];

const TeamSection = () => (
  <section className="py-16">
    <div className="container">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <p className="text-primary font-display font-semibold text-sm uppercase tracking-wider mb-3">Our Team</p>
        <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
          Built by people who lived the problem
        </h2>
        <p className="text-muted-foreground text-lg">
          Legal ops veterans and AI engineers united by one goal — making contracts actionable.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
        {team.map((member, i) => (
          <div
            key={i}
            className="glass-card p-6 text-center group hover:border-primary/30 transition-colors"
          >
            <div className="w-20 h-20 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
              <span className="font-display text-xl font-bold text-primary">{member.initials}</span>
            </div>
            <h3 className="font-display font-semibold text-lg">{member.name}</h3>
            <p className="text-primary text-sm font-medium mb-3">{member.role}</p>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4">{member.bio}</p>
            <button className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto hover:bg-primary/20 transition-colors">
              <Linkedin className="w-4 h-4 text-primary" />
            </button>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default TeamSection;