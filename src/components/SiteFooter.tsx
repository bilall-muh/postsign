import { Link } from "react-router-dom";
import { Linkedin, Instagram, Twitter } from "lucide-react";
import logo from "@/assets/logo.png";

const footerLinks = [
  { label: "Problem", href: "#problem" },
  { label: "Solution", href: "#solution" },
  { label: "Benefits", href: "#benefits" },
  { label: "Contact", href: "#contact" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
];

const socialLinks = [
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Twitter, href: "#", label: "X" },
];

const SiteFooter = () => (
  <footer className="border-t border-border py-12 bg-background">
    <div className="container space-y-8">
      <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <div className="space-y-3">
          <a href="#" className="flex items-center w-fit">
            <img src={logo} alt="PostSign" style={{ height: '120px' }} />
          </a>
          <p className="max-w-sm text-sm text-muted-foreground">
            Turn signed contracts into trackable obligations, accountable owners, and executed work.
          </p>
          <div className="flex items-center gap-3 pt-2">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                aria-label={social.label}
              >
                <social.icon className="w-4 h-4" />
              </a>
            ))}
          </div>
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
