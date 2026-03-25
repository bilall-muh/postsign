import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Send, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ContactSection = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Safety check
    if (!name || !email || !message) return;

    setIsSubmitting(true);

    try {
      const response = await fetch("https://formspree.io/f/mnjoqpee", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name,
          email: email,
          message: message,
        }),
      });

      if (response.ok) {
        toast({ 
          title: "Success!", 
          description: "Thank you! Your message has been sent to the PostSign team." 
        });
        // Clear the form fields after success
        setName("");
        setEmail("");
        setMessage("");
      } else {
        throw new Error("Submission failed");
      }
    } catch (error) {
      toast({ 
        variant: "destructive",
        title: "Error", 
        description: "Something went wrong. Please try again later." 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-background">
      <div className="container max-w-2xl">
        <ScrollReveal>
          <div className="text-center mb-12">
            <p className="text-primary font-display font-semibold text-sm uppercase tracking-widest mb-3">
              Contact
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4 tracking-tight">
              Get In Touch
            </h2>
            <p className="text-muted-foreground">
              Have questions about PostSign? We'd love to hear from you.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <form 
            onSubmit={handleSubmit} 
            className="bg-background rounded-xl border border-border p-8 shadow-sm space-y-6"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input 
                  id="name" 
                  name="name"
                  placeholder="Your name" 
                  value={name} 
                  onChange={(e) => setName(e.target.value)} 
                  className="h-11 rounded-xl bg-secondary/50" 
                  required 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input 
                  id="email" 
                  name="email"
                  type="email" 
                  placeholder="you@example.com" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                  className="h-11 rounded-xl bg-secondary/50" 
                  required 
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea 
                id="message" 
                name="message"
                placeholder="Tell us about your needs..." 
                rows={5} 
                value={message} 
                onChange={(e) => setMessage(e.target.value)} 
                className="rounded-xl bg-secondary/50" 
                required 
              />
            </div>
            <Button 
              type="submit" 
              className="w-full gap-2 rounded-xl shadow-md" 
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  Send Message <Send className="w-4 h-4" />
                </>
              )}
            </Button>
          </form>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default ContactSection;