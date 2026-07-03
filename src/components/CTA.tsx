import { ArrowIcon } from "./icons";

export default function CTA() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="reveal relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-mocha via-espresso to-espresso px-8 py-16 text-center shadow-2xl shadow-espresso/30 sm:px-16 sm:py-20">
          {/* Ambient */}
          <div className="pointer-events-none absolute inset-0 opacity-40">
            <div className="absolute -left-16 -top-16 h-72 w-72 rounded-full bg-caramel/40 blur-3xl animate-float-slow" />
            <div className="absolute -right-16 bottom-0 h-72 w-72 rounded-full bg-latte/30 blur-3xl animate-float-slower" />
          </div>

          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-cream/20 bg-cream/10 px-4 py-1.5 text-xs font-600 uppercase tracking-[0.18em] text-latte backdrop-blur">
              First cup is on us
            </span>
            <h2 className="mx-auto mt-6 max-w-2xl font-serif text-4xl font-500 leading-tight tracking-tight text-cream sm:text-5xl">
              Ready to taste the best coffee in New Milan?
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-cream/75">
              Join thousands of regulars and get your first specialty coffee
              free when you create an account today.
            </p>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="mx-auto mt-9 flex max-w-md flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                required
                placeholder="you@email.com"
                aria-label="Email address"
                className="w-full flex-1 rounded-full border border-cream/20 bg-cream/10 px-6 py-4 text-cream placeholder:text-cream/50 backdrop-blur focus:border-caramel focus:outline-none focus:ring-2 focus:ring-caramel/40"
              />
              <button
                type="submit"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-caramel px-7 py-4 text-base font-600 text-espresso transition-all duration-300 hover:-translate-y-0.5 hover:bg-latte"
              >
                Claim free cup
                <ArrowIcon className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </form>
            <p className="mt-4 text-xs text-cream/50">
              No spam, ever. Unsubscribe with one tap.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
