"use client";

import { useEffect, useState } from "react";
import { cx } from "@/lib/cx";
import { Icon } from "@/components/common/Icon";
import { Wordmark } from "@/components/common/Wordmark";
import { NAV_LINKS } from "@/constants/landing";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cx(
          "mx-auto flex max-w-7xl items-center justify-between px-5 transition-all duration-300 sm:px-8",
          scrolled
            ? "mt-2.5 h-14 rounded-2xl border border-black/[0.07] bg-paper/80 shadow-card backdrop-blur-xl sm:mx-auto sm:w-[calc(100%-3rem)]"
            : "mt-0 h-16 border-b border-transparent bg-transparent"
        )}
      >
        <Wordmark />

        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm text-foreground/65 transition-colors hover:bg-black/[0.04] hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <a
            href="#"
            className="rounded-lg px-3.5 py-2 text-sm font-medium text-foreground/75 transition-colors hover:text-foreground"
          >
            Sign in
          </a>
          <a
            href="#cta"
            className="group inline-flex items-center gap-1.5 rounded-lg bg-gold px-4 py-2 text-sm font-semibold text-ink transition-all hover:bg-gold-soft"
          >
            Start free
            <Icon.Arrow className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="grid h-10 w-10 place-items-center rounded-lg border border-black/[0.08] text-foreground md:hidden"
        >
          <div className="space-y-1.5">
            <span className={cx("block h-0.5 w-5 bg-current transition", open && "translate-y-2 rotate-45")} />
            <span className={cx("block h-0.5 w-5 bg-current transition", open && "opacity-0")} />
            <span className={cx("block h-0.5 w-5 bg-current transition", open && "-translate-y-2 -rotate-45")} />
          </div>
        </button>
      </div>

      {open && (
        <div className="mx-3 mt-2 rounded-2xl border border-black/[0.07] bg-paper/95 p-3 shadow-card backdrop-blur-xl md:hidden">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm text-foreground/80 hover:bg-black/[0.04]"
            >
              {item.label}
            </a>
          ))}
          <div className="mt-2 grid grid-cols-2 gap-2">
            <a href="#" className="rounded-lg border border-black/[0.08] px-3 py-2.5 text-center text-sm">
              Sign in
            </a>
            <a href="#cta" className="rounded-lg bg-gold px-3 py-2.5 text-center text-sm font-semibold text-ink">
              Start free
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
