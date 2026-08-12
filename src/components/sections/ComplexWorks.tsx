import { complexCompetencies } from "@/data/content";
import { Container, DisplayHeading, Eyebrow, Section } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/motion";

export function ComplexWorks() {
  return (
    <Section tone="dark">
      <Container>
        <Reveal>
          <Eyebrow className="text-white/55">Сложные работы</Eyebrow>
          <DisplayHeading className="mt-5 max-w-4xl text-[clamp(2.4rem,5.5vw,4.75rem)] text-white">
            Ремонт,
            <br />
            который требует
            <br />
            экспертизы.
          </DisplayHeading>
        </Reveal>

        <div className="mt-14 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {complexCompetencies.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.04} className="bg-graphite p-6 md:p-7">
              <p className="text-xs tracking-[0.16em] text-white/40">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-5 text-xl tracking-[-0.03em] text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/60">{item.text}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
