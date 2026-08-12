export const siteConfig = {
  name: "G-Motors",
  legalName: 'ООО «ДЖИМОТОРС»',
  legalNameAlt: 'ООО "ДжиМоторс"',
  tagline: "Специализированный технический центр BMW",
  description:
    "Специализированный сервис BMW и магазин новых / контрактных запчастей в Санкт-Петербурге. Диагностика, ремонт, установка, автомобили в разборе.",
  url: "https://g-motors.spb.ru",
  email: "g-motors.spb@yandex.ru",
  phones: {
    primary: {
      display: "8 (812) 777-12-72",
      href: "tel:+78127771272",
      raw: "+78127771272",
    },
    secondary: {
      display: "8 (921) 915-34-24",
      href: "tel:+79219153424",
      raw: "+79219153424",
    },
    parts: {
      display: "8 (921) 915-34-59",
      href: "tel:+79219153459",
      raw: "+79219153459",
      label: "Отдел запчастей",
    },
  },
  hours: {
    weekdays: "Пн–Пт 10:00–21:00",
    weekends: "Сб–Вс 11:00–20:00",
    short: "Пн–Пт 10–21; Сб–Вс 11–20",
    note: "Часы работы подтверждены на gmotorszap.ru (магазин / точка на Транспортном).",
  },
  messengers: {
    telegram: "https://t.me/gmotors_spb",
    /** Footer social channel on the previous site; differs from booking bot. VERIFY. */
    telegramSocial: "https://t.me/gmotorsspb",
    max: "https://max.ru/u/f9LHodD0cOIKNQp1pUPs3VHeFo7AOu1mE-Dz03UcSidPSOkYLO9Oq6GBeTQ",
    whatsapp: "https://wa.me/79219153424",
  },
  social: {
    youtube: "https://youtube.com/channel/UCGbfVd-OvwT9QWvZuVlnr7g?view_as=subscriber",
    vk: "https://m.vk.com/gmotors_club",
  },
  partsShop: {
    url: "https://gmotorszap.ru/",
    label: "Магазин запчастей",
  },
  city: "Санкт-Петербург",
  stats: [
    { value: "15", suffix: "", label: "лет работы в Санкт-Петербурге" },
    { value: "1600", suffix: "+", label: "отремонтированных и дооснащенных автомобилей" },
    { value: "10", suffix: "", label: "профессиональных мастеров" },
    { value: "2", suffix: "", label: "сервисных центра" },
  ],
  guarantee: {
    distance: "15 000 км",
    period: "6 месяцев",
    note: "Гарантия на все виды работ — 15 000 км или 6 месяцев.",
    extended:
      "Расширенная гарантия на контрактные запчасти, купленные и установленные в сервисе.",
  },
  certificate: {
    title: "Партнеры по качеству BMW",
    issuer: "АО «АВТОДОМ»",
    subject: "ООО «ДЖИМОТОРС»",
    program: "Партнеры по качеству BMW",
    description:
      "Официальный сертификат BMW Group подтверждает партнерский статус ООО «ДЖИМОТОРС» в программе «Партнеры по качеству BMW». Сертификат выдан официальным дилером BMW — АО «АВТОДОМ».",
    image: "/images/brand/cert-bmw.png",
    /** Validity date line on the published scan is blank — verify current status. */
    validityNote: "Срок действия сертификата требует уточнения по актуальному документу.",
  },
  promotions: [
    { title: "Скидка новым клиентам", detail: "5% на все услуги" },
    { title: "Полная покраска", detail: "скидка 10%" },
    { title: "День рождения", detail: "дополнительные бонусы" },
    {
      title: "Страхование",
      detail: "помощь с ОСАГО / КАСКО и постановкой на учет в ГИБДД",
    },
  ],
  extras: {
    clubService: "Клубный сервис BMW России — формулировка с действующего сайта.",
    payments: "Оплата картой и наличными",
    installment:
      "Рассрочка или кредит совместно с Тинькофф и рядом банков России — на услуги и товары сервиса.",
    waiting: "Зона ожидания с кофе, фильмами и Wi‑Fi на точках обслуживания",
  },
  verificationNotes: [
    "Telegram: на сайте одновременно встречаются t.me/gmotors_spb (запись) и t.me/gmotorsspb (соцсеть) — требуется подтверждение актуального канала.",
    "Часы работы подтверждены на магазине gmotorszap.ru (Транспортный): Пн–Пт 10–21, Сб–Вс 11–20. Для Краснопутиловской отдельно не опубликованы.",
    "ИНН / ОГРН на сайте не опубликованы — в футере указано только юрлицо из политики и сертификата.",
    "Срок действия сертификата BMW на скане без даты — статус нужно подтвердить.",
    "Маркетинговый тезис «90% неисправностей за 2 часа» с прежнего сайта не перенесён в премиальную редакцию без дополнительной проверки.",
    "Каталог запчастей: seed из живых карточек Bazon (gmotorszap.ru). Полный импорт — через API Bazon (см. MIGRATION_BAZON.md).",
    "Отдел запчастей: +7 (921) 915-34-59 — номер с витрины магазина.",
  ],
} as const;

export type SiteConfig = typeof siteConfig;
