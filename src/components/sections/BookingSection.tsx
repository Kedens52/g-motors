import { Suspense } from "react";
import { BookingForm } from "@/components/forms/BookingForm";
import { SectionHeading } from "@/components/ui/layout";
import { siteConfig } from "@/data/site";

export function BookingSection({
  id = "booking",
  defaultService,
}: {
  id?: string;
  defaultService?: string;
}) {
  return (
    <section id={id} className="section-pad bg-surface">
      <div className="container-site">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Запись"
              title="Запишитесь в сервис"
              description="Оставьте заявку — специалист свяжется и предложит время на удобной станции. Или напишите в мессенджер."
            />
            <div className="mt-6 space-y-3 text-sm">
              <a
                href={siteConfig.phones.primary.href}
                className="block w-fit text-lg font-medium link-underline"
              >
                {siteConfig.phones.primary.display}
              </a>
              <a
                href={siteConfig.messengers.telegram}
                target="_blank"
                rel="noreferrer"
                className="block w-fit link-underline"
              >
                Telegram
              </a>
              <a
                href={siteConfig.messengers.max}
                target="_blank"
                rel="noreferrer"
                className="block w-fit link-underline"
              >
                MAX
              </a>
              <a
                href={siteConfig.messengers.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="block w-fit link-underline"
              >
                WhatsApp
              </a>
            </div>
          </div>
          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="border border-border bg-background p-8 text-sm text-muted">
                  Загрузка формы…
                </div>
              }
            >
              <BookingForm defaultService={defaultService} />
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  );
}
