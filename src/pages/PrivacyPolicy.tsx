const PrivacyPolicy = () => (
  <main className="min-h-screen bg-background pt-24 pb-16">
    <section className="container max-w-3xl space-y-8">
      <header className="space-y-4">
        <p className="font-display text-sm font-semibold uppercase tracking-wider text-primary">Legal</p>
        <h1 className="font-display text-4xl font-bold text-foreground md:text-5xl">Privacy Policy</h1>
        <p className="text-muted-foreground">
          We respect your privacy and only use submitted information to respond to inquiries, improve our services, and operate PostSign securely.
        </p>
      </header>

      <div className="glass-card space-y-6 p-8 text-sm leading-7 text-muted-foreground">
        <section>
          <h2 className="mb-2 font-display text-xl font-semibold text-foreground">Information We Collect</h2>
          <p>
            We may collect contact details, messages you submit, usage information, and technical data needed to maintain and improve the product experience.
          </p>
        </section>
        <section>
          <h2 className="mb-2 font-display text-xl font-semibold text-foreground">How We Use Information</h2>
          <p>
            We use information to respond to requests, provide support, monitor performance, and improve contract workflow features.
          </p>
        </section>
        <section>
          <h2 className="mb-2 font-display text-xl font-semibold text-foreground">Contact</h2>
          <p>
            For privacy questions, contact us at <a className="text-primary underline-offset-4 hover:underline" href="mailto:hello@postsign.io">hello@postsign.io</a>.
          </p>
        </section>
      </div>
    </section>
  </main>
);

export default PrivacyPolicy;
