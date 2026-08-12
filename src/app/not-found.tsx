import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container, DisplayHeading } from "@/components/ui/layout";

export default function NotFound() {
  return (
    <div className="section-pad">
      <Container>
        <p className="text-xs uppercase tracking-[0.16em] text-muted">404</p>
        <DisplayHeading as="h1" className="mt-4 text-[clamp(2.5rem,6vw,4.5rem)]">
          Страница
          <br />
          не найдена
        </DisplayHeading>
        <p className="mt-5 max-w-md text-muted">
          Проверьте адрес или вернитесь на главную. Запись в сервис доступна в один клик.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/">На главную</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link href="/contacts#booking">Записаться</Link>
          </Button>
        </div>
      </Container>
    </div>
  );
}
