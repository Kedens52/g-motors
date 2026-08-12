"use client";

import { useState } from "react";
import { faqItems } from "@/data/content";
import { Container, DisplayHeading, Eyebrow, Section } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/motion";
import { cn } from "@/lib/utils";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Section>
      <Container>
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <Eyebrow>FAQ</Eyebrow>
            <DisplayHeading className="mt-4 text-[clamp(2.2rem,4vw,3.5rem)]">
              Вопросы
              <br />
              до записи
            </DisplayHeading>
            <p className="mt-4 text-sm text-muted">
              Ответы опираются на опубликованные данные сервиса. Где точной
              информации нет — это отмечено прямо в ответе.
            </p>
          </Reveal>

          <div className="lg:col-span-8">
            <div className="divide-y divide-border border-y border-border">
              {faqItems.map((item, i) => {
                const isOpen = open === i;
                return (
                  <Reveal key={item.q} delay={i * 0.02}>
                    <button
                      type="button"
                      className="flex w-full items-start justify-between gap-6 py-5 text-left"
                      aria-expanded={isOpen}
                      onClick={() => setOpen(isOpen ? null : i)}
                    >
                      <span className="text-base md:text-lg tracking-[-0.02em]">{item.q}</span>
                      <span className={cn("mt-1 text-muted", isOpen && "text-accent")}>
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>
                    {isOpen ? (
                      <p className="pb-5 pr-8 text-sm leading-relaxed text-muted">{item.a}</p>
                    ) : null}
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
