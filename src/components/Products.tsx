import { ArrowIcon, StarIcon } from "./icons";

const PRODUCTS = [
  {
    img: "/images/product1.jpg",
    tag: "Signature",
    name: "Velvet Cappuccino",
    desc: "Double ristretto, silky micro-foam, a dusting of Piedmont cocoa.",
    price: "€3.80",
    rating: "4.9",
  },
  {
    img: "/images/product2.jpg",
    tag: "Chilled",
    name: "Iced Caramel Latte",
    desc: "Cold-pressed espresso, house caramel, and cloud-poured oat milk.",
    price: "€4.60",
    rating: "4.8",
  },
  {
    img: "/images/product3.jpg",
    tag: "Purist",
    name: "Single-Origin Espresso",
    desc: "A bright, honeyed shot with golden crema. Bold, clean, unforgettable.",
    price: "€3.40",
    rating: "5.0",
  },
];

export default function Products() {
  return (
    <section id="products" className="relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute right-0 top-1/3 -z-10 h-96 w-96 rounded-full bg-latte/25 blur-3xl" />
      <div className="mx-auto max-w-6xl px-6">
        <div className="reveal flex flex-col items-end justify-between gap-6 sm:flex-row">
          <div className="max-w-xl">
            <span className="text-xs font-600 uppercase tracking-[0.22em] text-caramel">
              The Menu
            </span>
            <h2 className="mt-4 font-serif text-4xl font-500 tracking-tight text-espresso sm:text-5xl">
              Made to be your favourite
            </h2>
          </div>
          <a
            href="#pricing"
            className="group inline-flex items-center gap-2 text-sm font-600 text-espresso"
          >
            View full menu
            <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-3">
          {PRODUCTS.map((p, i) => (
            <article
              key={p.name}
              className="reveal group flex flex-col overflow-hidden rounded-3xl border border-espresso/8 bg-white/80 shadow-sm backdrop-blur transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-espresso/15"
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={p.img}
                  alt={p.name}
                  className="h-full w-full object-cover transition-transform duration-[1.1s] group-hover:scale-110"
                />
                <span className="absolute left-4 top-4 rounded-full bg-foam/90 px-3 py-1 text-xs font-600 uppercase tracking-wider text-mocha backdrop-blur">
                  {p.tag}
                </span>
                <span className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-espresso/85 px-2.5 py-1 text-xs font-600 text-cream backdrop-blur">
                  <StarIcon className="h-3.5 w-3.5 text-latte" />
                  {p.rating}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-serif text-xl font-600 text-espresso">
                  {p.name}
                </h3>
                <p className="mt-2 flex-1 text-[15px] leading-relaxed text-mocha/75">
                  {p.desc}
                </p>
                <div className="mt-5 flex items-center justify-between">
                  <span className="font-serif text-2xl font-600 text-espresso">
                    {p.price}
                  </span>
                  <button className="inline-flex items-center gap-1.5 rounded-full bg-espresso px-4 py-2.5 text-sm font-600 text-cream transition-all duration-300 hover:bg-caramel hover:text-espresso">
                    Add to cup
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
