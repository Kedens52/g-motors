import type { Metadata } from "next";
import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/data/site";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { Container, DisplayHeading, Eyebrow, Section } from "@/components/ui/layout";

export const metadata: Metadata = createMetadata({
  title: "Политика конфиденциальности",
  description:
    "Политика обработки персональных данных ООО «ДжиМоторс» для сайта g-motors.spb.ru.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Главная", path: "/" },
          { name: "Политика конфиденциальности", path: "/privacy" },
        ]}
      />
      <Section className="">
        <Container>
          <Eyebrow>Документы</Eyebrow>
          <DisplayHeading as="h1" className="mt-4 max-w-4xl text-[clamp(2.2rem,4.5vw,3.8rem)]">
            Политика обработки персональных данных
          </DisplayHeading>
          <p className="mt-6 max-w-3xl text-muted">
            Настоящая политика составлена в соответствии с требованиями Федерального закона
            от 27.07.2006 № 152-ФЗ «О персональных данных» и определяет порядок обработки
            персональных данных, предпринимаемый {siteConfig.legalNameAlt} (далее — Оператор).
          </p>

          <div className="prose-privacy mt-12 max-w-3xl space-y-8 text-sm leading-relaxed text-foreground/85">
            <section>
              <h2 className="text-xl tracking-[-0.02em]">1. Общие положения</h2>
              <p className="mt-3 text-muted">
                1.1. Оператор ставит своей важнейшей целью соблюдение прав и свобод человека
                и гражданина при обработке его персональных данных.
              </p>
              <p className="mt-3 text-muted">
                1.2. Политика применяется ко всей информации, которую Оператор может получить
                о посетителях веб-сайта {siteConfig.url}/.
              </p>
            </section>

            <section>
              <h2 className="text-xl tracking-[-0.02em]">2. Основные понятия</h2>
              <p className="mt-3 text-muted">
                В политике используются понятия автоматизированной обработки, блокирования,
                веб-сайта, информационной системы персональных данных, обезличивания,
                обработки, оператора, персональных данных, пользователя, предоставления,
                распространения, трансграничной передачи и уничтожения персональных данных —
                в значениях, установленных законодательством РФ и исходной политикой Оператора.
              </p>
            </section>

            <section>
              <h2 className="text-xl tracking-[-0.02em]">3. Права и обязанности Оператора</h2>
              <p className="mt-3 text-muted">
                Оператор вправе получать достоверные данные от субъекта персональных данных
                и продолжать обработку в случаях, предусмотренных законом. Оператор обязан
                предоставлять информацию об обработке, организовывать обработку в соответствии
                с законодательством, отвечать на обращения субъектов, принимать меры защиты
                персональных данных и публиковать настоящую Политику.
              </p>
            </section>

            <section>
              <h2 className="text-xl tracking-[-0.02em]">4. Права субъектов персональных данных</h2>
              <p className="mt-3 text-muted">
                Субъект персональных данных вправе получать информацию об обработке своих данных,
                требовать уточнения, блокирования или уничтожения данных в предусмотренных законом
                случаях, отзывать согласие и обжаловать действия Оператора.
              </p>
            </section>

            <section>
              <h2 className="text-xl tracking-[-0.02em]">5. Принципы обработки</h2>
              <p className="mt-3 text-muted">
                Обработка осуществляется на законной и справедливой основе, ограничивается
                заранее определёнными целями, без избыточности данных. Обеспечиваются точность
                данных и хранение не дольше, чем требуют цели обработки, если иной срок не
                установлен законом или договором.
              </p>
            </section>

            <section>
              <h2 className="text-xl tracking-[-0.02em]">6. Цели обработки</h2>
              <p className="mt-3 text-muted">
                Среди целей обработки — информирование пользователя, в том числе посредством
                электронных сообщений, а также обработка обращений и заявок, направленных через сайт.
              </p>
            </section>

            <section>
              <h2 className="text-xl tracking-[-0.02em]">7. Условия обработки</h2>
              <p className="mt-3 text-muted">
                Обработка персональных данных осуществляется с согласия субъекта либо при наличии
                иных оснований, предусмотренных законодательством РФ.
              </p>
            </section>

            <section>
              <h2 className="text-xl tracking-[-0.02em]">8. Порядок сбора, хранения и передачи</h2>
              <p className="mt-3 text-muted">
                Оператор обеспечивает сохранность персональных данных и принимает меры,
                исключающие доступ неуполномоченных лиц. Пользователь может актуализировать данные
                или отозвать согласие, направив уведомление на электронную почту{" "}
                <a href={`mailto:${siteConfig.email}`} className="text-foreground link-underline">
                  {siteConfig.email}
                </a>
                .
              </p>
            </section>

            <section>
              <h2 className="text-xl tracking-[-0.02em]">Контакты Оператора</h2>
              <p className="mt-3 text-muted">
                {siteConfig.legalNameAlt}
                <br />
                Сайт: {siteConfig.url}
                <br />
                Email: {siteConfig.email}
                <br />
                Телефон: {siteConfig.phones.primary.display}
              </p>
            </section>
          </div>
        </Container>
      </Section>
    </>
  );
}
