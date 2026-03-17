const TermsAndConditions = () => (
  <main className="min-h-screen bg-background pt-24 pb-16">
    <section className="container max-w-3xl space-y-8">
      <header className="space-y-4">
        <p className="font-display text-sm font-semibold uppercase tracking-wider text-primary">Legal</p>
        <h1 className="font-display text-4xl font-bold text-foreground md:text-5xl">Terms & Conditions</h1>
        <p className="text-muted-foreground">
          By using PostSign, you agree to use the service lawfully, protect account access, and avoid misuse of the platform or its content.
        </p>
      </header>

      <div className="glass-card space-y-6 p-8 text-sm leading-7 text-muted-foreground">
        <section>
          <h2 className="mb-2 font-display text-xl font-semibold text-foreground">Use of Service</h2>
          <p>
            You may use PostSign for legitimate business purposes related to contract operations and post-signature workflow management.
          </p>
        </section>
        <section>
          <h2 className="mb-2 font-display text-xl font-semibold text-foreground">User Responsibilities</h2>
          <p>
            You are responsible for submitted content, protecting sensitive information, and ensuring your use complies with applicable laws and agreements.
          </p>
        </section>
        <section>
          <h2 className="mb-2 font-display text-xl font-semibold text-foreground">Contact</h2>
          <p>
            For terms-related questions, contact us at <a className="text-primary underline-offset-4 hover:underline" href="mailto:hello@postsign.io">hello@postsign.io</a>.
          </p>
        </section>
      </div>
    </section>
  </main>
);

export default TermsAndConditions;
