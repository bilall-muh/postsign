import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ScrollReveal";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import SiteNavbar from "@/components/SiteNavbar";
import SiteFooter from "@/components/SiteFooter";

const heroCards = [
  { icon: "📄", label: "Upload Contract" },
  { icon: "🧠", label: "Extract Obligations" },
  { icon: "✅", label: "Assign Tasks" },
];

const floatClasses = ["animate-float", "animate-float-delayed", "animate-float"] as const;

const HeroSection = () => (
  <section className="relative min-h-screen flex items-center pt-16 overflow-hidden hero-gradient">
    <div className="absolute inset-0 opacity-20">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-primary/10 rounded-full blur-[100px]" />
    </div>
    <div className="container relative grid lg:grid-cols-2 gap-12 items-center">
      <div className="space-y-8">
        <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight text-slate-50">
          Transform Contracts Into <span className="text-gradient">Managed Work</span>
        </h1>
        <p className="text-lg text-slate-400 max-w-lg leading-relaxed">
          Extract obligations, assign tasks, and track execution from your signed contracts automatically
        </p>
        <Button size="lg" className="gap-2 rounded-xl shadow-md" asChild>
          <a href="#contact">
            Get Started <ArrowRight className="w-4 h-4" />
          </a>
        </Button>
      </div>
      <div className="hidden lg:flex flex-col items-center relative">
        {heroCards.map((card, i) => (
          <div key={i} className="flex flex-col items-center">
            <div
              className={`glass-card-dark p-8 text-center w-56 ${floatClasses[i]} relative z-10`}
              style={{ animationDelay: `${i * 500}ms` }}
            >
              <span className="text-4xl mb-3 block">{card.icon}</span>
              <span className="font-display font-semibold text-slate-50">{card.label}</span>
            </div>
            {i < heroCards.length - 1 && (
              <svg
                width="120"
                height="60"
                viewBox="0 0 120 60"
                fill="none"
                className={`my-1 ${i === 0 ? 'self-start ml-8' : 'self-end mr-8'}`}
                style={{ transform: i === 0 ? 'scaleX(1)' : 'scaleX(-1)' }}
              >
                <path
                  d="M60 0 C60 30, 110 30, 110 55"
                  stroke="hsl(var(--primary) / 0.5)"
                  strokeWidth="2"
                  strokeDasharray="6 4"
                  fill="none"
                />
                <polygon
                  points="104,50 110,60 116,50"
                  fill="hsl(var(--primary) / 0.5)"
                />
              </svg>
            )}
          </div>
        ))}
      </div>
    </div>
  </section>
);

const problems = [
  {
    icon: "⏰",
    title: "Missed Deadlines",
    desc: "Obligations buried in documents lead to missed dates and compliance issues",
  },
  {
    icon: "🔀",
    title: "Fragmented Tracking",
    desc: "Contract obligations scattered across emails, spreadsheets, and systems",
  },
  {
    icon: "❓",
    title: "Unclear Ownership",
    desc: "No clear accountability for who handles which contract obligations",
  },
  {
    icon: "🔧",
    title: "Manual Extraction",
    desc: "Legal teams manually extract and re-enter contract terms into systems",
  },
];

const ProblemSection = () => (
  <section id="problem" className="py-24 bg-secondary">
    <div className="container">
      <ScrollReveal>
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-primary font-display font-semibold text-sm uppercase tracking-widest mb-3">The Problem</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4 tracking-tight">The Problem With Contract Operations</h2>
        </div>
      </ScrollReveal>
      <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {problems.map((p, i) => (
          <ScrollReveal key={i} delay={i * 100}>
            <div className="bg-background rounded-xl border border-border p-6 shadow-sm hover:shadow-md transition-all duration-300 flex items-start gap-4">
              <span className="text-3xl shrink-0">{p.icon}</span>
              <div>
                <h3 className="font-display text-lg font-semibold mb-1 tracking-tight">{p.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{p.desc}</p>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

const steps = [
  { num: 1, title: "Upload Contract", desc: "Upload your signed PDF contracts directly to PostSign" },
  { num: 2, title: "Extract Obligations", desc: "AI automatically extracts key obligations, dates, and parties" },
  { num: 3, title: "Review & Assign", desc: "Review extracted data and assign tasks to team members" },
  { num: 4, title: "Track & Push", desc: "Monitor execution, get reminders, maintain audit trails, and push to Jira or Slack" },
];

const SolutionSection = () => (
  <section id="solution" className="py-24 bg-background">
    <div className="container">
      <ScrollReveal>
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-primary font-display font-semibold text-sm uppercase tracking-widest mb-3">Solution</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4 tracking-tight">How PostSign Works</h2>
        </div>
      </ScrollReveal>
      <div className="relative max-w-2xl mx-auto">
        <div className="space-y-8">
          {steps.map((step, i) => (
            <ScrollReveal key={i} delay={i * 120}>
              <div className="flex items-start gap-6 md:pl-4">
                <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center shrink-0 relative z-10">
                  <span className="font-display text-xl font-bold text-primary">{step.num}</span>
                </div>
                <div className="bg-background rounded-xl border border-border p-6 flex-1 shadow-sm hover:shadow-md transition-all duration-300">
                  <h3 className="font-display text-lg font-semibold mb-1 tracking-tight">{step.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const benefits = [
  { icon: "⚡", title: "Save Time", desc: "Eliminate manual extraction. Get structured contract data in seconds." },
  { icon: "🛡️", title: "Prevent Missed Deadlines", desc: "Never miss an obligation. Smart reminders keep everyone on track." },
  { icon: "👥", title: "Clear Accountability", desc: "Assign responsibilities with full visibility across your team." },
  { icon: "📊", title: "Better Insights", desc: "Understand your contract obligations at a glance with dashboards." },
  { icon: "🔒", title: "Audit Ready", desc: "Complete audit trail of all extractions, assignments, and approvals." },
  { icon: "🔄", title: "Seamless Integration", desc: "Integrates with your existing contract management and project tools like Jira or Slack." },
];

const BenefitsSection = () => (
  <section id="benefits" className="py-24 bg-secondary">
    <div className="container">
      <ScrollReveal>
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-primary font-display font-semibold text-sm uppercase tracking-widest mb-3">Benefits</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4 tracking-tight">Why Teams Choose PostSign</h2>
        </div>
      </ScrollReveal>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {benefits.map((b, i) => (
          <ScrollReveal key={i} delay={i * 80}>
            <div className="bg-background rounded-xl border border-border p-8 shadow-sm hover:shadow-md transition-all duration-300 group">
              <span className="text-4xl mb-4 block">{b.icon}</span>
              <h3 className="font-display text-lg font-semibold mb-2 tracking-tight">{b.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{b.desc}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

const features = [
  {
    num: 1,
    title: "Intelligent Extraction",
    desc: "Our AI understands contract language and extracts obligations, dates, and key parties with high accuracy.",
  },
  {
    num: 2,
    title: "Task Management",
    desc: "Create actionable tasks from extracted obligations and assign them to team members with due dates.",
  },
  {
    num: 3,
    title: "Execution Tracking",
    desc: "Monitor progress, receive notifications, and maintain a complete record of all contract activities.",
  },
];

const FeaturesSection = () => (
  <section id="features" className="py-24 bg-background">
    <div className="container">
      <ScrollReveal>
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-primary font-display font-semibold text-sm uppercase tracking-widest mb-3">Features</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4 tracking-tight">Powerful Features</h2>
        </div>
      </ScrollReveal>
      <div className="space-y-6 max-w-4xl mx-auto">
        {features.map((f, i) => (
          <ScrollReveal key={i} delay={i * 120}>
            <div className="gradient-border rounded-xl p-8 flex items-start gap-6 hover:shadow-md transition-all duration-300">
              <span className="font-display text-6xl font-bold text-primary/15 leading-none shrink-0">0{f.num}</span>
              <div>
                <h3 className="font-display text-xl font-semibold mb-2 tracking-tight">{f.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

const CTASection = () => (
  <section className="py-32 relative hero-gradient">
    <div className="absolute inset-0 opacity-20">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary/20 rounded-full blur-[150px]" />
    </div>
    <div className="container relative text-center max-w-3xl mx-auto">
      <ScrollReveal>
        <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 text-secondary tracking-tight">
          Ready to Transform Your <span className="text-gradient">Contract Operations?</span>
        </h2>
        <p className="text-slate-400 text-lg mb-10 max-w-xl mx-auto">
          Get Early Access Now and Stop Missing Deadlines.
        </p>
        <Button size="lg" className="gap-2 rounded-xl shadow-md" asChild>
          <a href="#contact">
            Get Started <ArrowRight className="w-4 h-4" />
          </a>
        </Button>
      </ScrollReveal>
    </div>
  </section>
);

const Index = () => (
  <div className="min-h-screen bg-background overflow-x-hidden">
    <SiteNavbar />
    <HeroSection />
    <ProblemSection />
    <SolutionSection />
    <BenefitsSection />
    <FeaturesSection />
    <AboutSection />
    <ContactSection />
    <CTASection />
    <SiteFooter />
  </div>
);

export default Index;
