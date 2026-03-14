import { Zap, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ScrollReveal";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";

const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 glass-card border-t-0 border-x-0 rounded-none">
    <div className="container flex items-center justify-between h-16">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
          <Zap className="w-4 h-4 text-primary-foreground" />
        </div>
        <span className="font-display font-bold text-xl text-foreground">PostSign</span>
      </div>
      <div className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
        <a href="#problem" className="hover:text-foreground transition-colors">Problem</a>
        <a href="#solution" className="hover:text-foreground transition-colors">Solution</a>
        <a href="#benefits" className="hover:text-foreground transition-colors">Benefits</a>
        <a href="#features" className="hover:text-foreground transition-colors">Features</a>
        <a href="#about" className="hover:text-foreground transition-colors">About</a>
        <a href="#contact" className="hover:text-foreground transition-colors">Contact</a>
      </div>
      <Button size="sm">Get Started</Button>
    </div>
  </nav>
);

const heroCards = [
  { icon: "📄", label: "Upload PDF" },
  { icon: "✨", label: "Extract Data" },
  { icon: "✓", label: "Assign Tasks" },
];

const floatClasses = ["animate-float", "animate-float-delayed", "animate-float"] as const;

const HeroSection = () => (
  <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
    <div className="absolute inset-0 opacity-20">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-primary/10 rounded-full blur-[100px]" />
    </div>
    <div className="container relative grid lg:grid-cols-2 gap-12 items-center">
      <div className="space-y-8">
        <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight">
          Transform Contracts Into{" "}
          <span className="text-gradient">Managed Work</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
          Extract obligations, assign tasks, and track execution from your signed contracts automatically
        </p>
        <Button size="lg" className="gap-2 glow-teal">
          Get Started <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
      <div className="hidden lg:flex flex-col gap-6 items-center">
        {heroCards.map((card, i) => (
          <div
            key={i}
            className={`glass-card p-8 text-center w-56 ${floatClasses[i]}`}
            style={{ animationDelay: `${i * 500}ms` }}
          >
            <span className="text-4xl mb-3 block">{card.icon}</span>
            <span className="font-display font-semibold text-foreground">{card.label}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const problems = [
  { icon: "⏰", title: "Missed Deadlines", desc: "Obligations buried in documents lead to missed dates and compliance issues" },
  { icon: "🔀", title: "Fragmented Tracking", desc: "Contract obligations scattered across emails, spreadsheets, and systems" },
  { icon: "❓", title: "Unclear Ownership", desc: "No clear accountability for who handles which contract obligations" },
  { icon: "🔧", title: "Manual Extraction", desc: "Legal teams manually extract and re-enter contract terms into systems" },
];

const ProblemSection = () => (
  <section id="problem" className="py-24 relative">
    <div className="container">
      <ScrollReveal>
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-primary font-display font-semibold text-sm uppercase tracking-wider mb-3">The Problem</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">The Problem With Contract Operations</h2>
        </div>
      </ScrollReveal>
      {/* Alternating left-right layout instead of grid */}
      <div className="max-w-3xl mx-auto space-y-6">
        {problems.map((p, i) => (
          <ScrollReveal key={i} delay={i * 100}>
            <div className={`flex items-start gap-6 glass-card p-6 hover:border-primary/30 transition-all duration-300 ${i % 2 === 1 ? "md:ml-16" : "md:mr-16"}`}>
              <span className="text-4xl shrink-0">{p.icon}</span>
              <div>
                <h3 className="font-display text-lg font-semibold mb-1">{p.title}</h3>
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
  { num: 4, title: "Track & Execute", desc: "Monitor execution, get reminders, and maintain audit trails" },
];

const SolutionSection = () => (
  <section id="solution" className="py-24 relative">
    <div className="absolute inset-0 opacity-10">
      <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
    </div>
    <div className="container relative">
      <ScrollReveal>
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-primary font-display font-semibold text-sm uppercase tracking-wider mb-3">Solution</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">How PostSign Works</h2>
        </div>
      </ScrollReveal>
      {/* Timeline / connected steps */}
      <div className="relative max-w-2xl mx-auto">
        <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary/40 via-primary/20 to-transparent hidden md:block" />
        <div className="space-y-8">
          {steps.map((step, i) => (
            <ScrollReveal key={i} delay={i * 120}>
              <div className="flex items-start gap-6 md:pl-4">
                <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center shrink-0 relative z-10">
                  <span className="font-display text-xl font-bold text-primary">{step.num}</span>
                </div>
                <div className="glass-card p-6 flex-1 hover:glow-teal-sm transition-all duration-300">
                  <h3 className="font-display text-lg font-semibold mb-1">{step.title}</h3>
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
  { icon: "🔄", title: "Seamless Integration", desc: "Integrates with your existing contract management and project tools." },
];

const BenefitsSection = () => (
  <section id="benefits" className="py-24">
    <div className="container">
      <ScrollReveal>
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-primary font-display font-semibold text-sm uppercase tracking-wider mb-3">Benefits</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Why Teams Choose PostSign</h2>
        </div>
      </ScrollReveal>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {benefits.map((b, i) => (
          <ScrollReveal key={i} delay={i * 80}>
            <div className="glass-card p-8 hover:border-primary/30 transition-all duration-300 group">
              <span className="text-4xl mb-4 block">{b.icon}</span>
              <h3 className="font-display text-lg font-semibold mb-2">{b.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{b.desc}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

const features = [
  { num: 1, title: "Intelligent Extraction", desc: "Our AI understands contract language and extracts obligations, dates, and key parties with high accuracy." },
  { num: 2, title: "Task Management", desc: "Create actionable tasks from extracted obligations and assign them to team members with due dates." },
  { num: 3, title: "Execution Tracking", desc: "Monitor progress, receive notifications, and maintain a complete record of all contract activities." },
];

const FeaturesSection = () => (
  <section id="features" className="py-24 relative">
    <div className="container">
      <ScrollReveal>
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-primary font-display font-semibold text-sm uppercase tracking-wider mb-3">Features</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Powerful Features</h2>
        </div>
      </ScrollReveal>
      {/* Horizontal feature cards with large numbering */}
      <div className="space-y-6 max-w-4xl mx-auto">
        {features.map((f, i) => (
          <ScrollReveal key={i} delay={i * 120}>
            <div className="gradient-border rounded-xl p-8 flex items-start gap-6 hover:glow-teal-sm transition-all duration-300">
              <span className="font-display text-6xl font-bold text-primary/20 leading-none shrink-0">
                0{f.num}
              </span>
              <div>
                <h3 className="font-display text-xl font-semibold mb-2">{f.title}</h3>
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
  <section className="py-32 relative">
    <div className="absolute inset-0 opacity-20">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary/20 rounded-full blur-[150px]" />
    </div>
    <div className="container relative text-center max-w-3xl mx-auto">
      <ScrollReveal>
        <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
          Ready to Transform Your{" "}
          <span className="text-gradient">Contract Operations?</span>
        </h2>
        <p className="text-muted-foreground text-lg mb-10 max-w-xl mx-auto">
          Join teams that are saving hours every week with PostSign
        </p>
        <Button size="lg" className="gap-2 glow-teal">
          Get Started <ArrowRight className="w-4 h-4" />
        </Button>
      </ScrollReveal>
    </div>
  </section>
);

const Footer = () => (
  <footer className="border-t border-border py-12">
    <div className="container flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 rounded bg-primary flex items-center justify-center">
          <Zap className="w-3 h-3 text-primary-foreground" />
        </div>
        <span className="font-display font-bold text-foreground">PostSign</span>
      </div>
      <p className="text-sm text-muted-foreground">© 2026 PostSign. Contract operations, simplified.</p>
    </div>
  </footer>
);

const Index = () => (
  <div className="min-h-screen bg-background overflow-x-hidden">
    <Navbar />
    <HeroSection />
    <ProblemSection />
    <SolutionSection />
    <BenefitsSection />
    <FeaturesSection />
    <AboutSection />
    <ContactSection />
    <CTASection />
    <Footer />
  </div>
);

export default Index;
