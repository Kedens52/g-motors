import Image from "next/image";
import { siteConfig } from "@/data/site";
import { Container, DisplayHeading, Eyebrow, Section } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/motion";

export function Certificate() {
  const cert = siteConfig.certificate;

  return (
    <Section>
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <Eyebrow>Доверие</Eyebrow>
            <DisplayHeading className="mt-4 text-[clamp(2.2rem,4.5vw,3.8rem)]">
              Сертификат
              <br />
              BMW Group
            </DisplayHeading>
            <p className="mt-6 text-muted">{cert.description}</p>
            <dl className="mt-8 space-y-4 text-sm">
              <div className="border-b border-border pb-3">
                <dt className="text-muted">Программа</dt>
                <dd className="mt-1">{cert.program}</dd>
              </div>
              <div className="border-b border-border pb-3">
                <dt className="text-muted">Партнёр</dt>
                <dd className="mt-1">{cert.subject}</dd>
              </div>
              <div className="border-b border-border pb-3">
                <dt className="text-muted">Выдан</dt>
                <dd className="mt-1">{cert.issuer}</dd>
              </div>
            </dl>
            <p className="mt-6 text-xs text-muted">{cert.validityNote}</p>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.08}>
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
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
