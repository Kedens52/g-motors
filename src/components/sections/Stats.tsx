"use client";

import { siteConfig } from "@/data/site";
import { CountUp, Reveal } from "@/components/ui/motion";

export function Stats() {
  return (
    <section className="section-pad overflow-hidden">
      <div className="container-site">
        <Reveal>
          <p className="eyebrow">Цифры</p>
          <h2 className="display mt-4 max-w-3xl text-[clamp(2.2rem,5vw,4rem)]">
            Факты, которые
            <br />
            держат доверие
          </h2>
        </Reveal>

        <div className="mt-14 border-y border-[var(--line-strong)]">
          <div className="grid lg:grid-cols-12">
            <Reveal className="border-b border-[var(--line)] py-10 lg:col-span-5 lg:border-b-0 lg:border-r lg:pr-10">
              <p className="display text-[clamp(5.5rem,16vw,11rem)] leading-none">
                <CountUp value={15} />
              </p>
              <p className="tech-label mt-4">лет в Санкт-Петербурге</p>
            </Reveal>

            <div className="grid sm:grid-cols-2 lg:col-span-7">
              {[
                {
                  value: 1600,
                  suffix: "+",
                  label: "отремонтированных и дооснащенных автомобилей",
                },
                { value: 10, suffix: "", label: "профессиональных мастеров" },
                { value: 2, suffix: "", label: "сервисных центра" },
                {
                  value: 0,
                  display: "15 000",
                  suffix: " км",
                  label: `гарантии или ${siteConfig.guarantee.period}`,
                },
              ].map((item, i) => (
                <Reveal
                  key={item.label}
                  delay={0.05 * i}
                  className="border-b border-[var(--line)] p-6 last:border-b-0 sm:odd:border-r sm:[&:nth-last-child(-n+2)]:border-b-0"
                >
                  <p className="display text-4xl md:text-5xl">
                    {"display" in item && item.display ? (
                      <>
                        {item.display}
                        {item.suffix}
                      </>
                    ) : (
                      <CountUp value={item.value} suffix={item.suffix} />
                    )}
                  </p>
                  <p className="mt-3 max-w-[16rem] text-sm text-muted">{item.label}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
