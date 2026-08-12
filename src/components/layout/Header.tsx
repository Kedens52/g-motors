"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, Phone, Search, ShoppingBag, X } from "lucide-react";
import { mainNav } from "@/data/navigation";
import { siteConfig } from "@/data/site";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { cn } from "@/lib/utils";
import { useScrolled } from "@/components/ui/motion";
import { useCartStore } from "@/store/cart";
import { useUiStore } from "@/store/ui";

export function Header() {
  const scrolled = useScrolled(8);
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const openSearch = useUiStore((s) => s.openSearch);
  const count = useCartStore((s) => s.items.reduce((n, i) => n + i.qty, 0));

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    setOpen(false);
    setMega(null);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-border/80 bg-surface/95 backdrop-blur-md transition-all duration-[var(--duration)]",
        scrolled ? "h-14 md:h-[68px]" : "h-14 md:h-[76px]"
      )}
    >
      <div className="container-site flex h-full items-center justify-between gap-2 md:gap-4">
        <BrandLogo variant="auto" priority />

        <nav className="hidden flex-1 items-center justify-center gap-1 xl:flex" aria-label="Основная навигация">
          {mainNav.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <div
                key={item.href + item.label}
                className="relative"
                onMouseEnter={() => setMega(item.label)}
                onMouseLeave={() => setMega(null)}
              >
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "inline-flex min-h-11 items-center px-3 text-[14px] transition-colors",
                    active
                      ? "font-medium text-foreground"
                      : "text-foreground/75 hover:text-foreground"
                  )}
                >
                  {item.label}
                  {active ? (
                    <span
                      className="ml-2 inline-block h-[3px] w-3 shrink-0 bg-[linear-gradient(90deg,var(--brand-blue)_0_33%,var(--brand-purple)_33%_66%,var(--brand-red)_66%_100%)]"
                      aria-hidden
                    />
                  ) : null}
                </Link>
                {"children" in item && item.children && mega === item.label ? (
                  <div className="absolute left-0 top-full min-w-[240px] border border-border bg-surface p-2 shadow-[var(--shadow-soft)]">
                    <ul>
                      {item.children.map((child) => (
                        <li key={child.href + child.label}>
                          <Link
                            href={child.href}
                            className="block rounded-[var(--radius-sm)] px-3 py-2.5 text-sm text-foreground/80 hover:bg-surface-secondary hover:text-foreground"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center">
          <button
            type="button"
            onClick={openSearch}
            className="hidden h-11 w-11 items-center justify-center text-foreground/70 transition-colors hover:text-foreground sm:inline-flex"
            aria-label="Поиск по сайту"
          >
            <Search className="h-4 w-4" strokeWidth={1.75} />
          </button>

          <a
            href={siteConfig.phones.primary.href}
            className="hidden min-h-11 items-center px-2 text-[13px] whitespace-nowrap text-foreground/70 transition-colors hover:text-foreground xl:inline-flex"
          >
            {siteConfig.phones.primary.display}
          </a>

          <Link
            href="/contacts#booking"
            className="hidden min-h-11 items-center px-3 text-[13px] font-medium text-foreground underline-offset-4 transition-colors hover:text-brand-blue hover:underline md:inline-flex"
          >
            Записаться
          </Link>

          <Link
            href="/cart"
            className="relative inline-flex h-11 w-11 items-center justify-center text-foreground/70 transition-colors hover:text-foreground"
            aria-label={mounted && count > 0 ? `Корзина, товаров: ${count}` : "Корзина"}
          >
            <ShoppingBag className="h-4 w-4" strokeWidth={1.75} />
            {mounted && count > 0 ? (
              <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-brand-red" />
            ) : null}
          </Link>

          <a
            href={siteConfig.phones.primary.href}
            className="inline-flex h-11 w-11 items-center justify-center text-foreground/70 transition-colors hover:text-foreground md:hidden"
            aria-label={`Позвонить ${siteConfig.phones.primary.display}`}
          >
            <Phone className="h-4 w-4" strokeWidth={1.75} />
          </a>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center text-foreground/70 transition-colors hover:text-foreground xl:hidden"
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" strokeWidth={1.75} /> : <Menu className="h-5 w-5" strokeWidth={1.75} />}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="absolute inset-x-0 top-full max-h-[min(80dvh,640px)] overflow-auto border-t border-border bg-surface shadow-[var(--shadow-lift)] xl:hidden"
        >
          <nav className="container-site flex flex-col py-2 pb-6" aria-label="Мобильная навигация">
            <button
              type="button"
              className="flex min-h-12 items-center justify-between border-b border-border py-3 text-left text-base"
              onClick={() => {
                setOpen(false);
                openSearch();
              }}
            >
              Поиск
              <span className="text-sm text-muted">найти</span>
            </button>
            {mainNav.map((item) => (
              <div key={item.href + item.label} className="border-b border-border/70">
                <Link
                  href={item.href}
                  className="flex min-h-12 items-center py-3 text-base font-medium"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
                {"children" in item && item.children ? (
                  <div className="grid grid-cols-1 gap-0 pb-2 pl-1 sm:grid-cols-2">
                    {item.children.map((child) => (
                      <Link
                        key={child.href + child.label}
                        href={child.href}
                        className="flex min-h-11 items-center py-2 text-sm text-muted"
                        onClick={() => setOpen(false)}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
            <div className="mt-4 grid grid-cols-2 gap-2">
              <a
                href={siteConfig.phones.primary.href}
                className="inline-flex min-h-12 items-center justify-center border border-border text-sm font-medium"
              >
                Позвонить
              </a>
              <Link
                href="/contacts#booking"
                className="inline-flex min-h-12 items-center justify-center bg-graphite text-sm font-medium !text-white"
                onClick={() => setOpen(false)}
              >
                Записаться
              </Link>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
