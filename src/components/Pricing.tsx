import { CheckIcon } from "./icons";
import { cn } from "../utils/cn";

const PLANS = [
  {
    name: "Casual",
    price: "€0",
    period: "free",
    desc: "For the occasional visitor who wants a little extra.",
    features: [
      "Digital loyalty card",
      "Free coffee every 10th cup",
      "Order ahead in the app",
      "Member-only seasonal drinks",
    ],
    cta: "Create free account",
    featured: false,
  },
  {
    name: "Devotee",
    price: "€19",
    period: "/mo",
    desc: "For the daily drinker who never wants to run out.",
    features: [
      "Everything in Casual",
      "1 free coffee every day",
      "20% off all beans & merch",
      "Skip-the-queue priority",
      "Free birthday cake slice",
    ],
    cta: "Start Devotee",
    featured: true,
  },
  {
    name: "Home Roaster",
    price: "€29",
    period: "/mo",
    desc: "Fresh, small-batch beans delivered to your door.",
    features: [
      "500g fresh beans weekly",
      "Rotating single-origins",
      "Carbon-neutral delivery",
      "Brew guides & tastings",
      "Pause or cancel anytime",
    ],
    cta: "Get beans delivered",
    featured: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="text-xs font-600 uppercase tracking-[0.22em] text-caramel">
            Rewards &amp; subscriptions
          </span>
          <h2 className="mt-4 font-serif text-4xl font-500 tracking-tight text-espresso sm:text-5xl">
            Pick your perfect pour
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-mocha/75">
            No lock-ins, no small print. Just better coffee and real rewards for
            showing up.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 items-stretch gap-7 lg:grid-cols-3">
          {PLANS.map((plan, i) => (
            <div
              key={plan.name}
              className={cn(
                "reveal relative flex flex-col rounded-3xl border p-8 transition-all duration-500 hover:-translate-y-2",
                plan.featured
                  ? "border-transparent bg-espresso text-cream shadow-2xl shadow-espresso/30 lg:-mt-4 lg:mb-4"
                  : "border-espresso/10 bg-white/75 text-espresso shadow-sm backdrop-blur hover:shadow-xl",
              )}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {plan.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-caramel px-4 py-1 text-xs font-700 uppercase tracking-wider text-espresso shadow-lg">
                  Most popular
                </span>
              )}
              <h3
                className={cn(
                  "font-serif text-2xl font-600",
                  plan.featured ? "text-cream" : "text-espresso",
                )}
              >
                {plan.name}
              </h3>
              <p
                className={cn(
                  "mt-2 text-sm leading-relaxed",
                  plan.featured ? "text-cream/70" : "text-mocha/70",
                )}
              >
                {plan.desc}
              </p>
              <div className="mt-6 flex items-end gap-1">
                <span className="font-serif text-5xl font-700">{plan.price}</span>
                <span
                  className={cn(
                    "mb-1.5 text-sm",
                    plan.featured ? "text-cream/60" : "text-mocha/60",
                  )}
                >
                  {plan.period}
                </span>
              </div>

              <ul className="mt-7 flex-1 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <span
                      className={cn(
                        "mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full",
                        plan.featured
                          ? "bg-caramel/25 text-latte"
                          : "bg-caramel/15 text-caramel",
                      )}
                    >
                      <CheckIcon className="h-3.5 w-3.5" />
                    </span>
                    <span className={plan.featured ? "text-cream/85" : "text-mocha/85"}>
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                className={cn(
                  "mt-8 w-full rounded-full px-6 py-3.5 text-sm font-600 transition-all duration-300 hover:-translate-y-0.5",
                  plan.featured
                    ? "bg-caramel text-espresso hover:bg-latte"
                    : "bg-espresso text-cream hover:bg-mocha",
                )}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
