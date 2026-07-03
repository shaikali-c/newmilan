const LOGOS = [
  "Corriere",
  "Vogue Italia",
  "The Brew Guide",
  "New Milan Living",
  "Slow Food",
  "Gambero Rosso",
];

export default function SocialProof() {
  const items = [...LOGOS, ...LOGOS];
  return (
    <section className="border-y border-espresso/5 bg-cream/40 py-10">
      <div className="mx-auto max-w-6xl px-6">
        <p className="reveal text-center text-xs font-600 uppercase tracking-[0.22em] text-mocha/50">
          Featured &amp; loved by
        </p>
        <div className="reveal relative mt-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <div className="flex w-max animate-marquee items-center gap-14">
            {items.map((logo, i) => (
              <span
                key={i}
                className="whitespace-nowrap font-serif text-xl font-500 text-mocha/45 transition-colors hover:text-mocha"
              >
                {logo}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
