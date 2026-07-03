import { BeanIcon, InstagramIcon } from "./icons";

const COLS = [
  {
    title: "Explore",
    links: ["Menu", "Our Craft", "Rewards", "Bean Subscription", "Gift Cards"],
  },
  {
    title: "Company",
    links: ["About Us", "Careers", "Press", "Sustainability", "Contact"],
  },
  {
    title: "Support",
    links: ["Help Center", "Order Status", "Store Locator", "Privacy", "Terms"],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-espresso/10 bg-cream/50 pt-16 pb-8">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:grid-cols-5">
          <div className="col-span-2">
            <a href="#top" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-espresso text-cream">
                <BeanIcon className="h-5 w-5" />
              </span>
              <span className="font-serif text-xl font-600 text-espresso">
                New Milan
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-mocha/70">
              Small-batch specialty coffee, roasted with love in the heart of
              Milan. Your daily ritual, perfected.
            </p>
            <div className="mt-5 flex gap-3">
              {[InstagramIcon, InstagramIcon, InstagramIcon].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-espresso/10 bg-white/60 text-mocha transition-all duration-300 hover:-translate-y-0.5 hover:border-caramel/40 hover:text-caramel"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {COLS.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-700 uppercase tracking-wider text-espresso">
                {col.title}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-mocha/70 transition-colors hover:text-espresso"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-espresso/10 pt-6 sm:flex-row">
          <p className="text-sm text-mocha/60">
            © {new Date().getFullYear()} New Milan Coffee Co. All rights
            reserved.
          </p>
          <p className="text-sm text-mocha/60">
            Made in Milan with ☕ &amp; care.
          </p>
        </div>
      </div>
    </footer>
  );
}
