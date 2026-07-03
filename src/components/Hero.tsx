import { ArrowIcon, StarIcon, LeafIcon } from "./icons";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28"
    >
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-foam via-cream/60 to-foam" />
        <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-caramel/20 blur-3xl animate-float-slow" />
        <div className="absolute -right-24 top-1/2 h-80 w-80 rounded-full bg-latte/30 blur-3xl animate-float-slower" />
        <div className="absolute left-1/2 bottom-0 h-72 w-72 -translate-x-1/2 rounded-full bg-mocha/10 blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-2">
        {/* Copy */}
        <div className="reveal">
          <span className="inline-flex items-center gap-2 rounded-full border border-caramel/30 bg-white/60 px-4 py-1.5 text-xs font-600 uppercase tracking-[0.18em] text-mocha backdrop-blur">
            <LeafIcon className="h-4 w-4 text-caramel" />
            Single-origin • Roasted in New Milan
          </span>

          <h1 className="mt-6 font-serif text-5xl font-500 leading-[1.05] tracking-tight text-espresso sm:text-6xl lg:text-7xl">
            Your daily ritual,
            <span className="block bg-gradient-to-r from-caramel via-mocha to-espresso bg-clip-text text-transparent">
              perfectly brewed.
            </span>
          </h1>

          <p className="mt-6 max-w-md text-lg leading-relaxed text-mocha/80">
            New Milan is where slow mornings meet exceptional coffee. Ethically
            sourced beans, roasted in small batches, and crafted by baristas who
            treat every cup like art.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#products"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-espresso px-7 py-4 text-base font-600 text-cream shadow-xl shadow-espresso/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-mocha hover:shadow-2xl"
            >
              Explore the Menu
              <ArrowIcon className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#pricing"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-espresso/15 bg-white/60 px-7 py-4 text-base font-600 text-espresso backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-espresso/30 hover:bg-white"
            >
              Join Rewards
            </a>
          </div>

          {/* Mini social proof */}
          <div className="mt-10 flex items-center gap-4">
            <div className="flex -space-x-3">
              {["avatar1", "avatar2", "avatar3"].map((a) => (
                <img
                  key={a}
                  src={`/images/${a}.jpg`}
                  alt=""
                  className="h-11 w-11 rounded-full border-2 border-foam object-cover"
                />
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1 text-caramel">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon key={i} className="h-4 w-4" />
                ))}
              </div>
              <p className="mt-0.5 text-sm text-mocha/70">
                <span className="font-600 text-espresso">4.9/5</span> from
                12,000+ happy regulars
              </p>
            </div>
          </div>
        </div>

        {/* Visual */}
        <div className="reveal relative" style={{ transitionDelay: "150ms" }}>
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md">
            <div className="absolute inset-0 rotate-3 rounded-[2.5rem] bg-gradient-to-br from-caramel/30 to-mocha/20 blur-sm" />
            <div className="group relative h-full w-full overflow-hidden rounded-[2.5rem] border border-white/50 shadow-2xl shadow-espresso/25">
              <img
                src="/images/hero.jpg"
                alt="A freshly crafted flat white with delicate latte art"
                className="h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-105"
              />
              {/* Steam */}
              <div className="pointer-events-none absolute left-1/2 top-6 flex -translate-x-1/2 gap-3 opacity-70">
                <span
                  className="h-16 w-1.5 rounded-full bg-white/40 blur-[2px] animate-steam"
                  style={{ animationDelay: "0s" }}
                />
                <span
                  className="h-16 w-1.5 rounded-full bg-white/40 blur-[2px] animate-steam"
                  style={{ animationDelay: "1.2s" }}
                />
                <span
                  className="h-16 w-1.5 rounded-full bg-white/40 blur-[2px] animate-steam"
                  style={{ animationDelay: "2.1s" }}
                />
              </div>
            </div>

            {/* Floating rating badge */}
            <div className="absolute -left-5 top-10 flex items-center gap-3 rounded-2xl border border-white/60 bg-foam/80 px-4 py-3 shadow-xl backdrop-blur-md animate-float-slow">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-caramel/20 text-caramel">
                <StarIcon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-700 text-espresso">
                  Barista's Choice
                </p>
                <p className="text-xs text-mocha/70">Award winning brew</p>
              </div>
            </div>

            {/* Floating price badge */}
            <div className="absolute -right-4 bottom-12 rounded-2xl border border-white/60 bg-espresso/90 px-5 py-4 text-cream shadow-xl backdrop-blur-md animate-float-slower">
              <p className="text-xs uppercase tracking-widest text-latte">
                From
              </p>
              <p className="font-serif text-2xl font-600">€3.40</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
