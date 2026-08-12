import Link from "next/link";
import Image from "next/image";
import { footerNav } from "@/data/navigation";
import { services } from "@/data/services";
import { locations } from "@/data/locations";
import { siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-graphite text-white">
      <div className="container-site py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Image
              src="/images/brand/logo.png"
              alt="G-Motors"
              width={140}
              height={48}
              className="h-10 w-auto object-contain brightness-0 invert"
            />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/65">
              Специализированный технический центр BMW и магазин новых / контрактных запчастей.
              Сервис, склад и установка — в одной системе.
            </p>
            <div className="mt-6 flex flex-wrap gap-4 text-sm text-white/75">
              <a href={siteConfig.social.youtube} target="_blank" rel="noreferrer" className="link-underline">
                YouTube
              </a>
              <a href={siteConfig.social.vk} target="_blank" rel="noreferrer" className="link-underline">
                VK
              </a>
              <a href={siteConfig.messengers.telegramSocial} target="_blank" rel="noreferrer" className="link-underline">
                Telegram
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <p className="text-xs uppercase tracking-[0.16em] text-white/45">Навигация</p>
            <ul className="mt-4 space-y-3 text-sm">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-white/75 hover:text-white link-underline">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs uppercase tracking-[0.16em] text-white/45">Услуги</p>
            <ul className="mt-4 space-y-3 text-sm">
              {services.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="text-white/75 hover:text-white link-underline">
                    {s.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs uppercase tracking-[0.16em] text-white/45">Контакты</p>
            <div className="mt-4 space-y-4 text-sm text-white/75">
              <a href={siteConfig.phones.primary.href} className="block text-lg text-white link-underline">
                {siteConfig.phones.primary.display}
              </a>
              <a href={siteConfig.phones.secondary.href} className="block link-underline">
                {siteConfig.phones.secondary.display}
              </a>
              <a href={`mailto:${siteConfig.email}`} className="block link-underline">
                {siteConfig.email}
              </a>
              <div className="space-y-3 pt-2">
                {locations.map((loc) => (
                  <div key={loc.id}>
                    <p className="text-white">{loc.shortName}</p>
                    <p className="text-white/60">{loc.address}</p>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-4 pt-2">
                <a href={siteConfig.messengers.telegram} target="_blank" rel="noreferrer" className="link-underline">
                  Telegram
                </a>
                <a href={siteConfig.messengers.max} target="_blank" rel="noreferrer" className="link-underline">
                  MAX
                </a>
                <a href={siteConfig.messengers.whatsapp} target="_blank" rel="noreferrer" className="link-underline">
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-white/45 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.legalName}. Специализированный сервис BMW, {siteConfig.city}.
          </p>
          <Link href="/privacy" className="link-underline">
            Политика конфиденциальности
          </Link>
        </div>
      </div>
    </footer>
  );
}
