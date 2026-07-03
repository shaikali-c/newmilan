import { StarIcon } from "./icons";

const REVIEWS = [
  {
    quote:
      "The velvet cappuccino ruined every other coffee for me. I plan my walk to work around this place now.",
    name: "Giulia Ferrari",
    role: "Regular since 2022",
    avatar: "/images/avatar1.jpg",
  },
  {
    quote:
      "Their subscription is the best thing I've done for my mornings. Fresh beans every Monday, zero effort.",
    name: "Marco Bianchi",
    role: "Home brewer",
    avatar: "/images/avatar2.jpg",
  },
  {
    quote:
      "Order-ahead is a game changer. My latte is ready the second I walk in — and it's genuinely the best in Milan.",
    name: "Luca Romano",
    role: "Freelance designer",
    avatar: "/images/avatar3.jpg",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative overflow-hidden bg-espresso py-24 text-cream sm:py-32">
      <div className="pointer-events-none absolute inset-0 -z-0 opacity-30">
        <div className="absolute -left-20 top-10 h-80 w-80 rounded-full bg-caramel/40 blur-3xl animate-float-slow" />
        <div className="absolute -right-16 bottom-10 h-72 w-72 rounded-full bg-mocha/60 blur-3xl animate-float-slower" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="text-xs font-600 uppercase tracking-[0.22em] text-latte">
            Loved in Milan &amp; beyond
          </span>
          <h2 className="mt-4 font-serif text-4xl font-500 tracking-tight sm:text-5xl">
            Regulars say it best
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {REVIEWS.map((r, i) => (
            <figure
              key={r.name}
              className="reveal flex flex-col rounded-3xl border border-cream/10 bg-cream/5 p-8 backdrop-blur transition-all duration-500 hover:-translate-y-1.5 hover:border-caramel/40 hover:bg-cream/10"
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              <div className="flex items-center gap-1 text-caramel">
                {Array.from({ length: 5 }).map((_, j) => (
                  <StarIcon key={j} className="h-4 w-4" />
                ))}
              </div>
              <blockquote className="mt-5 flex-1 font-serif text-lg leading-relaxed text-cream/90">
                "{r.quote}"
              </blockquote>
              <figcaption className="mt-7 flex items-center gap-3">
                <img
                  src={r.avatar}
                  alt=""
                  className="h-11 w-11 rounded-full border border-cream/20 object-cover"
                />
                <div>
                  <p className="text-sm font-600 text-cream">{r.name}</p>
                  <p className="text-xs text-latte/80">{r.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
