import { Gavel } from "lucide-react";
import { Link } from "react-router-dom";

const footerLinks = [
  { label: "Problem", href: "#problem" },
  { label: "Solution", href: "#solution" },
  { label: "Benefits", href: "#benefits" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
];

const SiteFooter = () => (
  <footer className="border-t border-border py-12 bg-background">
    <div className="container space-y-8">
      <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <div className="space-y-3">
          <a href="#" className="flex items-center gap-2 w-fit">
            <div className="w-6 h-6 rounded bg-primary flex items-center justify-center">
              <Gavel className="w-3 h-3 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-foreground">PostSign</span>
          </a>
          <p className="max-w-sm text-sm text-muted-foreground">
            Turn signed contracts into trackable obligations, accountable owners, and executed work.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <p className="mb-3 font-display text-sm font-semibold uppercase tracking-widest text-foreground">Navigation</p>
            <div className="flex flex-col gap-2 text-sm text-muted-foreground">
              {footerLinks.map((link) => (
                <a key={link.href} href={link.href} className="transition-colors hover:text-foreground">
                  {link.label}
                </a>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-3 font-display text-sm font-semibold uppercase tracking-widest text-foreground">Legal</p>
            <div className="flex flex-col gap-2 text-sm text-muted-foreground">
              {legalLinks.map((link) => (
                <Link key={link.href} to={link.href} className="transition-colors hover:text-foreground">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2 border-t border-border pt-6 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
        <p>© 2026 PostSign. Contract operations, simplified.</p>
        <p>Built for post-signature workflows.</p>
      </div>
    </div>
  </footer>
);

export default SiteFooter;
