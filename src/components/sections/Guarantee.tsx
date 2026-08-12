import Link from "next/link";
import { siteConfig } from "@/data/site";
import { Button } from "@/components/ui/button";

export function Guarantee() {
  return (
    <section className="bg-graphite text-white">
      <div className="container-site section-pad">
        <p className="eyebrow text-white/55 before:bg-gradient-to-r before:from-brand-blue before:to-brand-red">
          Гарантия
        </p>
        <h2 className="section-title mt-3 text-white">Условие работы, а не слоган</h2>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-white/60 md:text-base">
          {siteConfig.guarantee.note} {siteConfig.guarantee.extended}
        </p>

        <div className="mt-10 grid gap-6 border-t border-white/10 pt-8 sm:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-[0.08em] text-white/45">
              На все виды работ
            </p>
            <p className="mt-3 text-[clamp(2.5rem,5vw,3.75rem)] font-semibold tracking-[-0.04em]">
              {siteConfig.guarantee.distance}
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.08em] text-white/45">
              Или по сроку
            </p>
            <p className="mt-3 text-[clamp(2.5rem,5vw,3.75rem)] font-semibold tracking-[-0.04em]">
              {siteConfig.guarantee.period}
            </p>
          </div>
        </div>

        <div className="mt-8">
          <Button asChild variant="invert">
            <Link href="/contacts#booking">Записаться в сервис</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
