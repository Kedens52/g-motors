import { Suspense } from "react";
import { BookingForm } from "@/components/forms/BookingForm";
import { Container, DisplayHeading, Eyebrow, Section } from "@/components/ui/layout";
import { siteConfig } from "@/data/site";
import { Reveal } from "@/components/ui/motion";

export function BookingSection({
  id = "booking",
  defaultService,
}: {
  id?: string;
  defaultService?: string;
}) {
  return (
    <Section id={id} tone="surface">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <Eyebrow>Запись</Eyebrow>
            <DisplayHeading className="mt-4 text-[clamp(2.2rem,4.5vw,3.8rem)]">
              Запишитесь
              <br />
              в сервис
            </DisplayHeading>
            <p className="mt-5 max-w-md text-muted">
              Оставьте заявку — специалист свяжется с вами и предложит время на удобной станции.
              Или напишите напрямую в мессенджер.
            </p>
            <div className="mt-8 space-y-3 text-sm">
              <a href={siteConfig.phones.primary.href} className="block text-lg link-underline w-fit">
                {siteConfig.phones.primary.display}
              </a>
              <a href={siteConfig.messengers.telegram} target="_blank" rel="noreferrer" className="block link-underline w-fit">
                Telegram
              </a>
              <a href={siteConfig.messengers.max} target="_blank" rel="noreferrer" className="block link-underline w-fit">
                MAX
              </a>
              <a href={siteConfig.messengers.whatsapp} target="_blank" rel="noreferrer" className="block link-underline w-fit">
                WhatsApp
              </a>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-7" delay={0.08}>
            <Suspense
              fallback={
                <div className="border border-border bg-surface p-8 text-sm text-muted">
                  Загрузка формы…
                </div>
              }
            >
              <BookingForm defaultService={defaultService} />
            </Suspense>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
