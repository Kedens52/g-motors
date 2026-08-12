"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, Phone, Search, ShoppingBag, X } from "lucide-react";
import { mainNav } from "@/data/navigation";
import { siteConfig } from "@/data/site";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useScrolled } from "@/components/ui/motion";
import { useCartStore } from "@/store/cart";
import { useUiStore } from "@/store/ui";

export function Header() {
  const scrolled = useScrolled(8);
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const openSearch = useUiStore((s) => s.openSearch);
  const count = useCartStore((s) => s.items.reduce((n, i) => n + i.qty, 0));

  useEffect(() => setMounted(true), []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-border/80 bg-surface/95 backdrop-blur-md transition-all duration-[var(--duration)]",
        scrolled ? "h-[68px]" : "h-[76px]"
      )}
    >
      <div className="container-site flex h-full items-center justify-between gap-4">
        <Link href="/" className="flex shrink-0 items-center" aria-label="G-Motors">
          <Image
            src="/images/brand/logo.png"
            alt="G-Motors"
            width={140}
            height={48}
            className="h-9 w-auto object-contain md:h-10"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-1 xl:flex" aria-label="Основная навигация">
          {mainNav.map((item) => (
            <div
              key={item.href + item.label}
              className="relative"
              onMouseEnter={() => setMega(item.label)}
              onMouseLeave={() => setMega(null)}
            >
              <Link
                href={item.href}
                className="inline-flex min-h-11 items-center px-3 text-[14px] text-foreground/75 transition-colors hover:text-foreground"
              >
                {item.label}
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
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openSearch}
            className="inline-flex h-12 w-12 items-center justify-center rounded-[var(--radius-md)] border border-border hover:bg-surface-secondary"
            aria-label="Поиск"
          >
            <Search className="h-4 w-4" />
          </button>

          <a
            href={siteConfig.phones.primary.href}
            className="hidden text-[14px] font-medium whitespace-nowrap lg:inline hover:text-brand-blue"
          >
            {siteConfig.phones.primary.display}
          </a>

          <Button asChild size="default" className="hidden md:inline-flex">
            <Link href="/contacts#booking">Записаться</Link>
          </Button>

          <Link
            href="/cart"
            className="relative inline-flex h-12 w-12 items-center justify-center rounded-[var(--radius-md)] border border-border hover:bg-surface-secondary"
            aria-label="Корзина"
          >
            <ShoppingBag className="h-4 w-4" />
            {mounted && count > 0 ? (
              <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-red px-1 text-[10px] text-white">
                {count}
              </span>
            ) : null}
          </Link>

          <a
            href={siteConfig.phones.primary.href}
            className="inline-flex h-12 w-12 items-center justify-center rounded-[var(--radius-md)] border border-border md:hidden"
            aria-label="Позвонить"
          >
            <Phone className="h-4 w-4" />
          </a>

          <button
            type="button"
            className="inline-flex h-12 w-12 items-center justify-center rounded-[var(--radius-md)] border border-border xl:hidden"
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-border bg-surface xl:hidden">
          <nav className="container-site flex max-h-[70vh] flex-col overflow-auto py-3">
            {mainNav.map((item) => (
              <div key={item.href + item.label} className="border-b border-border/70 py-1">
                <Link
                  href={item.href}
                  className="block py-3 text-base"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
                {"children" in item && item.children ? (
                  <div className="mb-2 grid grid-cols-2 gap-1 pb-2 pl-1">
                    {item.children.map((child) => (
                      <Link
                        key={child.href + child.label}
                        href={child.href}
                        className="py-2 text-sm text-muted"
                        onClick={() => setOpen(false)}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
            <Link
              href="/contacts#booking"
              className="mt-3 inline-flex min-h-12 items-center justify-center rounded-[var(--radius-md)] bg-graphite text-white"
              onClick={() => setOpen(false)}
            >
              Записаться
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
