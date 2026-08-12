import { advantages } from "@/data/content";
import { Container, DisplayHeading, Eyebrow, Section } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/motion";

export function Advantages() {
  return (
    <Section id="advantages" tone="secondary">
      <Container>
        <Reveal>
          <Eyebrow>Преимущества</Eyebrow>
          <DisplayHeading className="mt-4 max-w-3xl text-[clamp(2.2rem,4.5vw,3.8rem)]">
            Факты, а не общие слова
          </DisplayHeading>
        </Reveal>

        <div className="mt-12 grid gap-x-8 gap-y-0 md:grid-cols-2">
          {advantages.map((item, i) => (
            <Reveal
              key={item.title}
              delay={i * 0.03}
              className="border-t border-border py-7"
            >
              <div className="flex gap-5">
                <span className="text-xs tracking-[0.14em] text-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-xl tracking-[-0.03em]">{item.title}</h3>
                  <p className="mt-2 text-sm text-muted">{item.fact}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
