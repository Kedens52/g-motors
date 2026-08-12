import Image from "next/image";
import { Container, DisplayHeading, Eyebrow, Section } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/motion";

export function Team() {
  return (
    <Section>
      <Container>
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <Eyebrow>Команда</Eyebrow>
            <DisplayHeading className="mt-4 text-[clamp(2.3rem,5vw,4.2rem)]">
              Машины меняются.
              <br />
              Экспертиза остаётся.
            </DisplayHeading>
          </Reveal>
          <Reveal className="lg:col-span-5" delay={0.08}>
            <p className="max-w-md text-muted">
              10 профессиональных мастеров работают с BMW: от диагностики и ТО
              до агрегатного ремонта, кузова и дооснащения. Именные портреты
              публикуем только при наличии подтверждённых материалов.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-12">
          <Reveal className="relative aspect-[16/11] overflow-hidden img-zoom md:col-span-7">
            <Image
              src="/images/gallery/gallery-07.jpg"
              alt="Специалист G-Motors за подбором запчастей"
              fill
              sizes="(max-width: 768px) 100vw, 58vw"
              className="object-cover"
            />
          </Reveal>
          <Reveal className="relative aspect-[4/5] overflow-hidden img-zoom md:col-span-5" delay={0.08}>
            <Image
              src="/images/gallery/gallery-12.jpg"
              alt="Диагностика BMW специалистом G-Motors"
              fill
              sizes="(max-width: 768px) 100vw, 42vw"
              className="object-cover"
            />
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
