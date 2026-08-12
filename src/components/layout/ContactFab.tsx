"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

/** Desktop-only contact FAB — на mobile связь через header/phone и sticky CTA */
export function ContactFab() {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [open]);

  const items = [
    { href: siteConfig.phones.primary.href, label: "Позвонить", hint: siteConfig.phones.primary.display },
    { href: siteConfig.messengers.telegram, label: "Telegram", hint: "Запись в сервис", external: true },
    { href: siteConfig.messengers.max, label: "MAX", hint: "Запись в сервис", external: true },
    { href: siteConfig.messengers.whatsapp, label: "WhatsApp", hint: siteConfig.phones.secondary.display, external: true },
  ];

  return (
    <div className="fixed bottom-8 right-8 z-50 hidden md:block" ref={panelRef}>
      {open ? (
        <div
          className="mb-3 w-[280px] overflow-hidden border border-border bg-surface shadow-[var(--shadow-lift)]"
          role="menu"
          aria-label="Способы связи"
        >
          {items.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noreferrer" : undefined}
              className="flex flex-col gap-0.5 border-b border-border px-4 py-3 last:border-b-0 hover:bg-surface-secondary"
              role="menuitem"
              onClick={() => setOpen(false)}
            >
              <span className="text-sm font-medium">{item.label}</span>
              <span className="text-xs text-muted">{item.hint}</span>
            </a>
          ))}
        </div>
      ) : null}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "inline-flex h-12 items-center justify-center gap-2 bg-graphite px-4 !text-white shadow-[var(--shadow-soft)]",
          open && "bg-graphite-soft"
        )}
        aria-expanded={open}
        aria-label={open ? "Закрыть контакты" : "Связаться"}
      >
        {open ? <X className="h-4 w-4" /> : <MessageCircle className="h-4 w-4" />}
        <span className="text-sm">{open ? "Закрыть" : "Связь"}</span>
      </button>
    </div>
  );
}
