import {
  LeafIcon,
  SparkIcon,
  ClockIcon,
  HeartIcon,
  CupIcon,
  BeanIcon,
} from "./icons";

const FEATURES = [
  {
    icon: BeanIcon,
    title: "Single-Origin Beans",
    body: "Traceable, ethically sourced beans from the world's finest micro-farms, chosen for flavour and fairness.",
  },
  {
    icon: SparkIcon,
    title: "Small-Batch Roasting",
    body: "Roasted daily in our New Milan lab so every bag reaches your cup at its aromatic peak.",
  },
  {
    icon: CupIcon,
    title: "Master Baristas",
    body: "Trained through our own academy, our baristas dial in each shot to perfection.",
  },
  {
    icon: LeafIcon,
    title: "Sustainable by Design",
    body: "Compostable cups, reusable rewards, and carbon-neutral delivery on every order.",
  },
  {
    icon: ClockIcon,
    title: "Ready in Minutes",
    body: "Order ahead from the app and skip the queue — your coffee is waiting when you arrive.",
  },
  {
    icon: HeartIcon,
    title: "Crafted with Care",
    body: "From the first pour to the last sip, we obsess over the details that make coffee feel special.",
  },
];

export default function Features() {
  return (
    <section id="features" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="text-xs font-600 uppercase tracking-[0.22em] text-caramel">
            Why New Milan
          </span>
          <h2 className="mt-4 font-serif text-4xl font-500 tracking-tight text-espresso sm:text-5xl">
            Great coffee is no accident
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-mocha/75">
            Every cup is the result of a hundred small decisions — from the farm
            to the froth. Here's what goes into yours.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <div
              key={f.title}
              className="reveal group relative overflow-hidden rounded-3xl border border-espresso/8 bg-white/70 p-8 shadow-sm backdrop-blur transition-all duration-500 hover:-translate-y-1.5 hover:border-caramel/30 hover:shadow-xl hover:shadow-espresso/10"
              style={{ transitionDelay: `${(i % 3) * 100}ms` }}
            >
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-caramel/5 transition-transform duration-500 group-hover:scale-150" />
              <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cream to-latte/50 text-mocha transition-transform duration-500 group-hover:scale-110 group-hover:text-caramel">
                <f.icon className="h-7 w-7" />
              </span>
              <h3 className="relative mt-6 font-serif text-xl font-600 text-espresso">
                {f.title}
              </h3>
              <p className="relative mt-3 text-[15px] leading-relaxed text-mocha/75">
                {f.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
