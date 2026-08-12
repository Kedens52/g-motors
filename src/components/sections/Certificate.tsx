import Image from "next/image";
import { siteConfig } from "@/data/site";
import { SectionHeading } from "@/components/ui/layout";

export function Certificate() {
  const cert = siteConfig.certificate;

  return (
    <section className="section-pad bg-background">
      <div className="container-site">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Сертификат"
              title="Партнёры по качеству BMW"
              description={cert.description}
            />
            <dl className="mt-6 space-y-3 text-sm">
              <div className="border-b border-border pb-3">
                <dt className="text-muted">Программа</dt>
                <dd className="mt-1 font-medium">{cert.program}</dd>
              </div>
              <div className="border-b border-border pb-3">
                <dt className="text-muted">Партнёр</dt>
                <dd className="mt-1 font-medium">{cert.subject}</dd>
              </div>
              <div className="border-b border-border pb-3">
                <dt className="text-muted">Выдан</dt>
                <dd className="mt-1 font-medium">{cert.issuer}</dd>
              </div>
            </dl>
            <p className="mt-4 text-xs text-muted">{cert.validityNote}</p>
          </div>

          <div className="lg:col-span-7">
            <div className="border border-border bg-surface p-3 md:p-5">
              <div className="relative aspect-[4/3] overflow-hidden bg-surface-secondary">
                <Image
                  src={cert.image}
                  alt="Сертификат Партнеры по качеству BMW — ООО ДЖИМОТОРС"
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
