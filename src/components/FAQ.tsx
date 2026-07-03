import { useState } from "react";
import { PlusIcon } from "./icons";
import { cn } from "../utils/cn";

const FAQS = [
  {
    q: "Where do you source your coffee?",
    a: "We work directly with a curated group of micro-farms across Ethiopia, Colombia, and Brazil. Every bean is traceable and sourced through fair, long-term partnerships that pay well above market rate.",
  },
  {
    q: "Can I order ahead and skip the queue?",
    a: "Absolutely. Our app lets you order and pay in advance, then pick up at your chosen time. Devotee members get priority preparation so your cup is always ready first.",
  },
  {
    q: "How does the bean subscription work?",
    a: "Choose your roast preference and cadence, and we deliver freshly roasted beans straight to your door — roasted within 24 hours of shipping. Pause, swap, or cancel anytime, no questions asked.",
  },
  {
    q: "Do you offer dairy-free options?",
    a: "Yes! We stock barista-grade oat, almond, and coconut milk at no extra charge on any subscription plan. Every drink on our menu can be made plant-based.",
  },
  {
    q: "Is New Milan really sustainable?",
    a: "We're carbon-neutral on all deliveries, use fully compostable cups, and reward reusable-cup customers with bonus loyalty points. Sustainability isn't a feature for us — it's the foundation.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-6">
        <div className="reveal text-center">
          <span className="text-xs font-600 uppercase tracking-[0.22em] text-caramel">
            Good to know
          </span>
          <h2 className="mt-4 font-serif text-4xl font-500 tracking-tight text-espresso sm:text-5xl">
            Questions, answered
          </h2>
        </div>

        <div className="mt-12 space-y-3">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            return (
              <div
                key={item.q}
                className="reveal overflow-hidden rounded-2xl border border-espresso/10 bg-white/70 backdrop-blur transition-colors hover:border-caramel/30"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-serif text-lg font-600 text-espresso">
                    {item.q}
                  </span>
                  <span
                    className={cn(
                      "flex h-8 w-8 flex-none items-center justify-center rounded-full bg-cream text-mocha transition-transform duration-300",
                      isOpen && "rotate-45 bg-espresso text-cream",
                    )}
                  >
                    <PlusIcon className="h-5 w-5" />
                  </span>
                </button>
                <div
                  className={cn(
                    "grid transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0",
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 text-[15px] leading-relaxed text-mocha/75">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
