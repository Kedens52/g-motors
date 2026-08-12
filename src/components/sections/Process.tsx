import { processSteps } from "@/data/content";
import { Container, DisplayHeading, Eyebrow, Section } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/motion";

export function Process() {
  return (
    <Section tone="dark">
      <Container>
        <Reveal>
          <Eyebrow className="text-white/55">Процесс</Eyebrow>
          <DisplayHeading className="mt-4 max-w-3xl text-[clamp(2.3rem,5vw,4.2rem)] text-white">
            От записи
            <br />
            до готового
            <br />
            автомобиля
          </DisplayHeading>
        </Reveal>

        <ol className="mt-14 grid gap-0 border-t border-white/10 md:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((step, i) => (
            <Reveal
              key={step.n}
              delay={i * 0.04}
              className="border-b border-white/10 p-6 md:p-7"
            >
              <li className="list-none">
                <p className="text-xs tracking-[0.16em] text-white/40">{step.n}</p>
                <h3 className="mt-5 text-xl text-white tracking-[-0.03em]">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/60">{step.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
