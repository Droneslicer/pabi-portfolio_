"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Wordmark } from "@/components/brand/wordmark";
import { brand } from "@/config/brand";
import { primaryNav } from "@/content/navigation";
import { cn } from "@/lib/cn";

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const desktop = window.matchMedia("(min-width: 48rem)");
    function onBreakpoint() {
      if (desktop.matches) setOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    }

    desktop.addEventListener("change", onBreakpoint);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      desktop.removeEventListener("change", onBreakpoint);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      <header className="from-canvas/90 via-canvas/40 fixed inset-x-0 top-0 z-50 bg-gradient-to-b to-transparent">
        <div className="max-w-site px-gutter mx-auto flex h-[var(--nav-height)] w-full items-center justify-between">
          <Link
            href="/"
            aria-label={`${brand.name} home`}
            className="text-3xl"
            onClick={() => setOpen(false)}
          >
            <Wordmark />
          </Link>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-10">
              {primaryNav.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative py-2 text-sm tracking-[0.12em] transition-colors duration-300",
                        active ? "text-ivory" : "text-grey hover:text-ivory"
                      )}
                    >
                      {item.label}
                      {active && (
                        <span
                          aria-hidden
                          className="bg-silver absolute inset-x-0 bottom-0 h-px"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
            className="-mr-2 flex h-11 items-center gap-3 px-2 font-mono text-xs tracking-[0.2em] uppercase md:hidden"
          >
            <span>{open ? "Close" : "Menu"}</span>
            <span aria-hidden className="relative block h-2.5 w-5">
              <span
                className={cn(
                  "ease-editorial absolute top-0 left-0 h-px w-full bg-current transition-transform duration-300",
                  open && "translate-y-[4.5px] rotate-45"
                )}
              />
              <span
                className={cn(
                  "ease-editorial absolute bottom-0 left-0 h-px w-full bg-current transition-transform duration-300",
                  open && "-translate-y-[4.5px] -rotate-45"
                )}
              />
            </span>
          </button>
        </div>
      </header>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Primary mobile"
          className="bg-canvas px-gutter fixed inset-0 z-40 flex flex-col overflow-y-auto pt-[calc(var(--nav-height)+1.5rem)] pb-10 md:hidden"
        >
          <ul className="border-hairline border-t">
            {primaryNav.map((item) => (
              <li key={item.href} className="border-hairline border-b">
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={
                    isActive(pathname, item.href) ? "page" : undefined
                  }
                  className="aria-[current=page]:text-silver block py-5 font-serif text-5xl font-light tracking-tight"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </>
  );
}
