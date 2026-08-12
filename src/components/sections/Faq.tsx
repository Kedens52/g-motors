"use client";

import { useState } from "react";
import { faqItems } from "@/data/content";
import { SectionHeading } from "@/components/ui/layout";
import { cn } from "@/lib/utils";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="section-pad bg-background">
      <div className="container-site">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="FAQ"
              title="Вопросы до записи"
              description="Ответы по опубликованным данным сервиса. Где точной информации нет — это отмечено в ответе."
            />
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-border border-y border-border">
              {faqItems.map((item, i) => {
                const isOpen = open === i;
                const panelId = `faq-panel-${i}`;
                const buttonId = `faq-button-${i}`;
                return (
                  <div key={item.q}>
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        className="flex w-full min-h-14 items-start justify-between gap-3 py-4 text-left sm:gap-6 sm:py-5"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpen(isOpen ? null : i)}
                      >
                        <span className="text-base tracking-[-0.02em] md:text-lg">
                          {item.q}
                        </span>
                        <span
                          className={cn(
                            "mt-1 shrink-0 text-lg text-muted",
                            isOpen && "text-brand-blue"
                          )}
                          aria-hidden
                        >
                          {isOpen ? "−" : "+"}
                        </span>
                      </button>
                    </h3>
                    {isOpen ? (
                      <p
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className="pb-5 pr-8 text-sm leading-relaxed text-muted"
                      >
                        {item.a}
                      </p>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
