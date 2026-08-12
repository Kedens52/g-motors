import Image from "next/image";
import { works } from "@/data/content";
import { SectionHeading } from "@/components/ui/layout";
import { cn } from "@/lib/utils";

export function WorksGallery() {
  return (
    <section id="works" className="section-pad bg-background">
      <div className="container-site">
        <SectionHeading
          eyebrow="Галерея"
          title="Наши работы"
          description="Реальные кадры техцентра. Подписи отражают то, что видно на фото — без выдуманных кейсов."
        />

        <div className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {works.map((item) => (
            <article
              key={item.id}
              className={cn(
                "mb-4 break-inside-avoid overflow-hidden bg-surface",
                item.size === "tall" && "sm:pt-4"
              )}
            >
              <div
                className={cn(
                  "relative overflow-hidden img-zoom",
                  item.size === "tall"
                    ? "aspect-[3/4]"
                    : item.size === "wide"
                      ? "aspect-[16/11]"
                      : "aspect-square"
                )}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover"
                  sizes="(max-width:768px) 100vw, 33vw"
                />
              </div>
              <div className="p-4">
                <h3 className="text-sm font-medium tracking-[-0.02em]">{item.title}</h3>
                {item.subtitle ? (
                  <p className="mt-1 text-xs text-muted">{item.subtitle}</p>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
