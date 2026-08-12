import Link from "next/link";
import { cn } from "@/lib/utils";

type BrandLogoProps = {
  variant?: "full" | "mark" | "auto";
  className?: string;
  priority?: boolean;
  href?: string | false;
};

export function BrandLogo({
  className,
  priority = false,
  href = "/",
}: BrandLogoProps) {
  // brand-mark.png — ваш знак с вырезанным чёрным фоном, без плашек
  const logo = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/images/brand/brand-mark.png"
      alt="ДрайМоторс"
      width={200}
      height={68}
      decoding="async"
      {...(priority ? { fetchPriority: "high" as const } : {})}
      className="h-7 w-auto max-h-9 object-contain object-left sm:h-8 lg:h-9"
      style={{ backgroundColor: "transparent", backgroundImage: "none" }}
    />
  );

  const wrapClass = cn("inline-flex shrink-0 items-center", className);

  if (href === false) {
    return <span className={wrapClass}>{logo}</span>;
  }

  return (
    <Link href={href} className={wrapClass} aria-label="ДрайМоторс — на главную">
      {logo}
    </Link>
  );
}
