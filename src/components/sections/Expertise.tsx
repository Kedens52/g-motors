import Image from "next/image";
import { Reveal } from "@/components/ui/motion";

export function Expertise() {
  return (
    <section className="overflow-hidden bg-graphite text-white">
      <div className="container-site section-pad">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-8">
            <p className="tech-label text-white/45">Манифест</p>
            <h2 className="display mt-5 text-[clamp(2.6rem,7vw,6.2rem)]">
              Не меняем
              <br />
              детали вслепую.
              <br />
              <span className="text-white/45">Сначала причина.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col justify-end lg:col-span-4">
            <p className="max-w-sm text-sm leading-relaxed text-white/60 md:text-base">
              Инженерный подход к BMW: диагностика систем, согласование объёма работ,
              затем ремонт. Сложные агрегаты, электроника, кузов и дооснащение —
              в одном контуре со складом запчастей.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-12">
          <Reveal className="relative aspect-[16/10] overflow-hidden md:col-span-8 img-zoom">
            <Image
              src="/images/gallery/gallery-12.jpg"
              alt="Диагностика BMW"
              fill
              className="object-cover"
              sizes="(max-width:768px) 100vw, 66vw"
            />
          </Reveal>
          <Reveal delay={0.08} className="relative aspect-[4/5] overflow-hidden md:col-span-4 img-zoom">
            <Image
              src="/images/gallery/gallery-01.jpg"
              alt="Двигатель на стенде"
              fill
              className="object-cover"
              sizes="(max-width:768px) 100vw, 33vw"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4">
              <p className="tech-label text-white/70">Агрегатный ремонт</p>
            </div>
          </Reveal>
        </div>

        <div className="mt-10 overflow-hidden border-y border-white/10 py-4">
          <div className="marquee-track tech-label text-white/35">
            {[
              "Диагностика",
              "Двигатель",
              "АКПП",
              "Мехатроника",
              "Кодирование",
              "Кузовной участок",
              "Контрактные запчасти",
              "Установка",
              "Диагностика",
              "Двигатель",
              "АКПП",
              "Мехатроника",
              "Кодирование",
              "Кузовной участок",
              "Контрактные запчасти",
              "Установка",
            ].map((item, i) => (
              <span key={`${item}-${i}`} className="inline-flex items-center gap-8">
                {item}
                <span className="text-white/15">/</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
