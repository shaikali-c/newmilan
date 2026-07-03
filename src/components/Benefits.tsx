import { CheckIcon } from "./icons";

const POINTS = [
  "Freshly roasted beans delivered to your door every week",
  "Earn a free coffee with every 8th cup, automatically",
  "Order ahead and skip the morning queue entirely",
  "Barista-grade recipes you can recreate at home",
];

const STATS = [
  { value: "38", label: "Coffee origins" },
  { value: "12k+", label: "Daily cups poured" },
  { value: "24h", label: "Roast-to-shelf time" },
];

export default function Benefits() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-2">
        {/* Image side */}
        <div className="reveal relative order-2 lg:order-1">
          <div className="relative overflow-hidden rounded-[2.5rem] border border-white/50 shadow-2xl shadow-espresso/20">
            <img
              src="/images/interior.jpg"
              alt="The warm, minimalist interior of Milan coffee shop"
              className="aspect-[4/5] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso/40 via-transparent to-transparent" />
          </div>

          {/* Stat cards */}
          <div className="absolute -bottom-8 left-1/2 flex -translate-x-1/2 gap-3 rounded-3xl border border-white/60 bg-foam/85 p-4 shadow-xl backdrop-blur-md">
            {STATS.map((s) => (
              <div key={s.label} className="px-4 text-center">
                <p className="font-serif text-2xl font-700 text-espresso">
                  {s.value}
                </p>
                <p className="mt-0.5 text-[11px] uppercase tracking-wider text-mocha/60">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Copy side */}
        <div className="reveal order-1 lg:order-2">
          <span className="text-xs font-600 uppercase tracking-[0.22em] text-caramel">
            The New Milan difference
          </span>
          <h2 className="mt-4 font-serif text-4xl font-500 leading-tight tracking-tight text-espresso sm:text-5xl">
            More than coffee. A better morning.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-mocha/75">
            We built New Milan for people who refuse to compromise on their
            daily cup. From bean to barista, everything is designed to make your
            ritual effortless and unforgettable.
          </p>

          <ul className="mt-8 space-y-4">
            {POINTS.map((p) => (
              <li key={p} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-caramel/15 text-caramel">
                  <CheckIcon className="h-4 w-4" />
                </span>
                <span className="text-[15px] leading-relaxed text-mocha/85">
                  {p}
                </span>
              </li>
            ))}
          </ul>

          <a
            href="#pricing"
            className="mt-9 inline-flex items-center justify-center rounded-full bg-espresso px-7 py-3.5 text-base font-600 text-cream shadow-lg shadow-espresso/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-mocha"
          >
            Start your ritual
          </a>
        </div>
      </div>
    </section>
  );
}
