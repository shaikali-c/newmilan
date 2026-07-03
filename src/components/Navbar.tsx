import { useEffect, useState } from "react";
import { cn } from "../utils/cn";
import { BeanIcon, MenuIcon, CloseIcon } from "./icons";

const LINKS = [
  { label: "Menu", href: "#products" },
  { label: "Our Craft", href: "#features" },
  { label: "Rewards", href: "#pricing" },
  { label: "Stories", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "py-2.5" : "py-4",
      )}
    >
      <nav
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between rounded-full px-5 py-2.5 transition-all duration-500 sm:px-6",
          scrolled
            ? "border border-white/60 bg-foam/70 shadow-[0_8px_30px_rgba(42,27,18,0.10)] backdrop-blur-xl"
            : "border border-transparent bg-transparent",
        )}
        style={{ marginLeft: "1rem", marginRight: "1rem" }}
      >
        <a href="#top" className="group flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-espresso text-cream transition-transform duration-500 group-hover:rotate-12">
            <BeanIcon className="h-5 w-5" />
          </span>
          <span className="font-serif text-xl font-600 tracking-tight text-espresso">
            New Milan
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="relative rounded-full px-4 py-2 text-sm font-500 text-mocha/80 transition-colors hover:text-espresso"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#pricing"
            className="rounded-full bg-espresso px-5 py-2.5 text-sm font-600 text-cream shadow-lg shadow-espresso/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-mocha hover:shadow-xl hover:shadow-espresso/30"
          >
            Order Now
          </a>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
          className="flex h-10 w-10 items-center justify-center rounded-full text-espresso transition-colors hover:bg-espresso/5 md:hidden"
        >
          {open ? (
            <CloseIcon className="h-6 w-6" />
          ) : (
            <MenuIcon className="h-6 w-6" />
          )}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={cn(
          "mx-4 mt-2 overflow-hidden rounded-3xl border border-white/60 bg-foam/90 shadow-xl backdrop-blur-xl transition-all duration-500 md:hidden",
          open
            ? "max-h-96 opacity-100"
            : "pointer-events-none max-h-0 opacity-0",
        )}
      >
        <ul className="flex flex-col gap-1 p-4">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-2xl px-4 py-3 text-base font-500 text-mocha transition-colors hover:bg-espresso/5"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li className="mt-1">
            <a
              href="#pricing"
              onClick={() => setOpen(false)}
              className="block rounded-2xl bg-espresso px-4 py-3 text-center text-base font-600 text-cream"
            >
              Order Now
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
