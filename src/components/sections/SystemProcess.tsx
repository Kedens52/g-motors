import { SectionHeading } from "@/components/ui/layout";

const steps = [
  {
    n: "01",
    title: "Подбор детали",
    text: "По VIN, артикулу или автомобилю — новые и контрактные позиции.",
  },
  {
    n: "02",
    title: "Проверка совместимости",
    text: "Сверяем комплектацию и узлы до заказа, чтобы деталь подошла.",
  },
  {
    n: "03",
    title: "Установка в сервисе",
    text: "Купили запчасть — можем сразу поставить на своей станции.",
  },
  {
    n: "04",
    title: "Гарантия",
    text: "На работы — 15 000 км или 6 месяцев. На установку контрактных — расширенные условия.",
  },
];

export function SystemProcess() {
  return (
    <section className="section-pad bg-surface">
      <div className="container-site">
        <SectionHeading
          eyebrow="Система"
          title="Подберём → привезём → установим"
          description="Сервис и склад работают как одна цепочка, а не как два отдельных бизнеса."
        />

        <ol className="mt-10 grid gap-0 border-t border-border md:grid-cols-4">
          {steps.map((step) => (
            <li
              key={step.n}
              className="border-b border-border py-6 md:border-b-0 md:border-r md:px-5 md:py-8 md:first:pl-0 md:last:border-r-0 md:last:pr-0"
            >
              <p className="font-mono text-xs text-muted">{step.n}</p>
              <h3 className="mt-4 text-lg font-semibold tracking-[-0.02em]">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
