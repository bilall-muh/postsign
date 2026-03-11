import { Linkedin } from "lucide-react";

const team = [
  {
    name: "Arjun Mehta",
    role: "Co-Founder & CEO",
    bio: "Former legal ops lead at a Fortune 500. Obsessed with post-signature workflows.",
    initials: "AM",
  },
  {
    name: "Priya Sharma",
    role: "Co-Founder & CTO",
    bio: "AI/NLP engineer with 10+ years building document intelligence systems.",
    initials: "PS",
  },
  {
    name: "David Chen",
    role: "Head of Product",
    bio: "Previously led CLM products at a top legal-tech company. User-experience obsessed.",
    initials: "DC",
  },
  {
    name: "Sarah Williams",
    role: "Head of Customer Success",
    bio: "Helped 200+ legal teams adopt contract tech. Knows the pain points inside out.",
    initials: "SW",
  },
];

const TeamSection = () => (
  <section id="team" className="py-24">
    <div className="container">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <p className="text-primary font-display font-semibold text-sm uppercase tracking-wider mb-3">Our Team</p>
        <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
          Built by people who lived the problem
        </h2>
        <p className="text-muted-foreground text-lg">
          Legal ops veterans, AI engineers, and product builders united by one goal — making contracts actionable.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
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
