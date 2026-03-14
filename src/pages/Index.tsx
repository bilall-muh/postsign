import { FileText, Brain, CheckCircle, Users, Shield, Bell, ArrowRight, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-abstract.jpg";
import AboutSection from "@/components/AboutSection";
import TeamSection from "@/components/TeamSection";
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
        <a href="#workflow" className="hover:text-foreground transition-colors">Workflow</a>
        <a href="#features" className="hover:text-foreground transition-colors">Features</a>
        <a href="#about" className="hover:text-foreground transition-colors">About</a>
        <a href="#contact" className="hover:text-foreground transition-colors">Contact</a>
      </div>
      <Button size="sm">Get Early Access</Button>
    </div>
  </nav>
);

const HeroSection = () => (
  <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
    <div className="absolute inset-0 opacity-20">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-primary/10 rounded-full blur-[100px]" />
    </div>
    <div className="container relative grid lg:grid-cols-2 gap-12 items-center">
      <div className="space-y-8">
        <div className="inline-flex items-center gap-2 glass-card px-4 py-2 text-sm text-muted-foreground">
          <span className="w-2 h-2 rounded-full bg-primary animate-glow-pulse" />
          Contract Operations Platform
        </div>
        <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight">
          Turn signed contracts into{" "}
          <span className="text-gradient">tracked action</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
          PostSign extracts obligations, assigns owners, tracks deadlines, and sends reminders — so nothing falls through the cracks after signing.
        </p>
        <div className="flex flex-wrap gap-4">
          <Button size="lg" className="gap-2 glow-teal">
            Start Free <ArrowRight className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="lg">
            See How It Works
          </Button>
        </div>
        <div className="flex items-center gap-6 text-sm text-muted-foreground">
          <span className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-primary" /> No credit card</span>
          <span className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-primary" /> Jira integration</span>
          <span className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-primary" /> SOC 2 ready</span>
        </div>
      </div>
      <div className="relative hidden lg:block">
        <div className="gradient-border rounded-2xl overflow-hidden glow-teal">
          <img src={heroImage} alt="PostSign contract intelligence" className="w-full rounded-2xl" />
        </div>
      </div>
    </div>
  </section>
);

const problems = [
  { icon: "⏰", title: "Deadlines are missed", desc: "Renewal dates and notice periods buried in PDF folders get forgotten." },
  { icon: "❓", title: "Ownership is unclear", desc: "No one knows who's responsible for following through on contract terms." },
  { icon: "📊", title: "Tracking is fragmented", desc: "Spreadsheets, calendars, and email threads create blind spots." },
];

const ProblemSection = () => (
  <section className="py-24 relative">
    <div className="container">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <p className="text-primary font-display font-semibold text-sm uppercase tracking-wider mb-3">The Problem</p>
        <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Contracts get signed. Then what?</h2>
        <p className="text-muted-foreground text-lg">Teams store contracts as PDFs and track obligations manually. Important commitments slip through the cracks.</p>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {problems.map((p, i) => (
          <div key={i} className="glass-card p-8 hover:border-primary/30 transition-colors">
            <span className="text-4xl mb-4 block">{p.icon}</span>
            <h3 className="font-display text-xl font-semibold mb-2">{p.title}</h3>
            <p className="text-muted-foreground leading-relaxed">{p.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const workflowSteps = [
  { icon: FileText, label: "Upload", desc: "Drop your signed contract PDF" },
  { icon: Brain, label: "AI Extracts", desc: "Obligations & dates pulled automatically" },
  { icon: CheckCircle, label: "Review", desc: "Accept, edit, or reject extracted items" },
  { icon: Users, label: "Assign", desc: "Set owners for each obligation" },
  { icon: Shield, label: "Approve", desc: "Manager approves & activates tracking" },
  { icon: Bell, label: "Track & Remind", desc: "Automated alerts via email & Slack" },
];

const WorkflowSection = () => (
  <section id="workflow" className="py-24 relative">
    <div className="absolute inset-0 opacity-10">
      <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
    </div>
    <div className="container relative">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <p className="text-primary font-display font-semibold text-sm uppercase tracking-wider mb-3">Workflow</p>
        <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">From PDF to tracked action in minutes</h2>
      </div>
       <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
         {workflowSteps.map((step, i) => (
           <div
             key={i}
             className="glass-card p-8 group hover:glow-teal-sm transition-all duration-300 opacity-0 animate-fade-up"
             style={{ animationDelay: `${i * 120}ms`, animationFillMode: 'forwards' }}
           >
             <div className="flex items-center gap-3 mb-4">
               <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                 <step.icon className="w-5 h-5 text-primary" />
               </div>
               <span className="text-xs font-display font-semibold text-muted-foreground uppercase tracking-wider">Step {i + 1}</span>
             </div>
             <h3 className="font-display text-xl font-semibold mb-2">{step.label}</h3>
             <p className="text-muted-foreground">{step.desc}</p>
           </div>
         ))}
       </div>
    </div>
  </section>
);

const features = [
  { title: "AI-Powered Extraction", desc: "Automatically pull obligations, dates, notice periods, and renewal terms from any contract PDF.", icon: Brain },
  { title: "Human-in-the-Loop Review", desc: "Review, edit, accept, or reject AI extractions before they go live. Full control, zero surprises.", icon: CheckCircle },
  { title: "Ownership & Accountability", desc: "Assign contract and obligation owners so responsibilities are crystal clear.", icon: Users },
  { title: "Smart Reminders", desc: "Due-soon, overdue, renewal, and notice reminders via email and Slack. Never miss a date.", icon: Bell },
  { title: "Jira Integration", desc: "Push approved obligations directly into Jira for seamless operational execution.", icon: ArrowRight },
  { title: "Workspace-Based", desc: "Organize by team, department, or client. Scale from one team to the whole company.", icon: Shield },
];

const FeaturesSection = () => (
  <section id="features" className="py-24">
    <div className="container">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <p className="text-primary font-display font-semibold text-sm uppercase tracking-wider mb-3">Features</p>
        <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Everything you need post-signature</h2>
        <p className="text-muted-foreground text-lg">PostSign handles the entire lifecycle from extraction to execution.</p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
         {features.map((f, i) => (
           <div
             key={i}
             className="glass-card p-8 hover:border-primary/30 transition-all duration-300 group opacity-0 animate-fade-up"
             style={{ animationDelay: `${i * 120}ms`, animationFillMode: 'forwards' }}
           >
             <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
               <f.icon className="w-6 h-6 text-primary" />
             </div>
             <h3 className="font-display text-lg font-semibold mb-2">{f.title}</h3>
             <p className="text-muted-foreground leading-relaxed text-sm">{f.desc}</p>
           </div>
         ))}
       </div>
    </div>
  </section>
);

const targetUsers = [
  "Legal Ops Managers",
  "Contract Managers",
  "Procurement Managers",
  "Operations Managers",
  "Legal Counsel",
  "Obligation Owners",
];

const UsersSection = () => (
  <section id="users" className="py-24">
    <div className="container">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <p className="text-primary font-display font-semibold text-sm uppercase tracking-wider mb-3">Built For</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Teams that care about contract follow-through</h2>
          <p className="text-muted-foreground text-lg mb-8">From legal ops to procurement, LexaFlow gives every stakeholder visibility into what's due, who owns it, and what's at risk.</p>
          <Button size="lg" className="gap-2 glow-teal">
            Start Free <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {targetUsers.map((user, i) => (
            <div key={i} className="glass-card p-5 flex items-center gap-3 hover:border-primary/30 transition-colors">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <Users className="w-4 h-4 text-primary" />
              </div>
              <span className="font-display font-medium text-sm">{user}</span>
            </div>
          ))}
        </div>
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
      <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
        Stop letting contracts{" "}
        <span className="text-gradient">collect dust</span>
      </h2>
      <p className="text-muted-foreground text-lg mb-10 max-w-xl mx-auto">
        Join teams that track every obligation, meet every deadline, and keep every stakeholder accountable.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <Button size="lg" className="gap-2 glow-teal">
          Get Early Access <ArrowRight className="w-4 h-4" />
        </Button>
        <Button variant="outline" size="lg">
          Book a Demo
        </Button>
      </div>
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
        <span className="font-display font-bold text-foreground">LexaFlow</span>
      </div>
      <p className="text-sm text-muted-foreground">© 2026 LexaFlow. Contract operations, simplified.</p>
    </div>
  </footer>
);

const Index = () => {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <ProblemSection />
      <WorkflowSection />
      <FeaturesSection />
      <UsersSection />
      <AboutSection />
      <TeamSection />
      <ContactSection />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Index;
