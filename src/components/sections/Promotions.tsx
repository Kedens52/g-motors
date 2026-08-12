import { siteConfig } from "@/data/site";
import { Container, DisplayHeading, Eyebrow, Section } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/motion";

export function Promotions() {
  return (
    <Section tone="secondary">
      <Container>
        <Reveal>
          <Eyebrow>Акции</Eyebrow>
          <DisplayHeading className="mt-4 text-[clamp(2rem,4vw,3.2rem)]">
            Действующие условия
          </DisplayHeading>
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {siteConfig.promotions.map((item, i) => (
            <Reveal
              key={item.title}
              delay={i * 0.04}
              className="border border-border bg-background p-6"
            >
              <p className="text-xs tracking-[0.14em] text-muted">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-5 text-xl tracking-[-0.03em]">{item.title}</h3>
              <p className="mt-2 text-sm text-muted">{item.detail}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
