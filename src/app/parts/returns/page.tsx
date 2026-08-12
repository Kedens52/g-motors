import type { Metadata } from "next";
import Link from "next/link";
import { createMetadata } from "@/lib/seo";
import { commerceConfig } from "@/data/products";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { Container, DisplayHeading, Eyebrow, Section } from "@/components/ui/layout";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = createMetadata({
  title: "Резерв и возврат запчастей",
  description:
    "Условия резерва и возврата запчастей G-Motors: согласование с менеджером, состояние товара, сроки.",
  path: "/parts/returns",
});

export default function PartsReturnsPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Главная", path: "/" },
          { name: "Запчасти", path: "/parts" },
          { name: "Резерв и возврат", path: "/parts/returns" },
        ]}
      />
      <Section className="">
        <Container>
          <Eyebrow>Магазин</Eyebrow>
          <DisplayHeading as="h1" className="mt-4 text-[clamp(2.4rem,5vw,4.2rem)]">
            Резерв
            <br />
            и возврат
          </DisplayHeading>
          <p className="mt-5 max-w-2xl text-muted md:text-lg">
            Кратко по правилам резерва и возврата. Точные условия по конкретной позиции
            подтверждает менеджер отдела запчастей.
          </p>

          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            <article className="border border-border p-6 md:p-8">
              <h2 className="text-xl tracking-[-0.03em]">Резерв</h2>
              <ul className="mt-4 space-y-3 text-sm text-muted">
                <li>Резерв оформляется после подтверждения наличия менеджером.</li>
                <li>
                  Срок резерва согласовывается индивидуально — зависит от спроса и типа
                  детали.
                </li>
                <li>
                  Для региональных отправок может потребоваться задаток перед отправкой.
                </li>
              </ul>
            </article>
            <article className="border border-border p-6 md:p-8">
              <h2 className="text-xl tracking-[-0.03em]">Возврат</h2>
              <ul className="mt-4 space-y-3 text-sm text-muted">
                <li>
                  Возврат возможен при сохранении товарного вида, комплектности и
                  упаковки — если иное не оговорено.
                </li>
                <li>
                  Контрактные и б/у позиции возвращаются по согласованию: состояние
                  фиксируется в карточке и на фото.
                </li>
                <li>
                  Электрика, электроника и детали после установки — возврат только при
                  заводском браке / ошибке подбора, подтверждённой менеджером.
                </li>
                <li>
                  Стоимость доставки при возврате по инициативе покупателя обычно не
                  компенсируется.
                </li>
              </ul>
            </article>
          </div>

          <p className="mt-10 max-w-3xl text-sm text-muted">
            {commerceConfig.disclaimer}
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/parts">К каталогу</Link>
            </Button>
            <Button asChild variant="secondary">
              <a href={commerceConfig.partsPhone.href}>
                Отдел запчастей · {commerceConfig.partsPhone.display}
              </a>
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
}
