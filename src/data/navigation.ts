export const mainNav = [
  {
    href: "/services",
    label: "Сервис",
    children: [
      { href: "/services/diagnostics", label: "Диагностика" },
      { href: "/services/maintenance", label: "ТО" },
      { href: "/services/engine", label: "Двигатель" },
      { href: "/services/transmission", label: "АКПП" },
      { href: "/services/suspension", label: "Подвеска" },
      { href: "/services/coding", label: "Кодирование" },
      { href: "/services/coding", label: "Дооснащение" },
      { href: "/services/body-repair", label: "Кузовной ремонт" },
      { href: "/services/painting", label: "Покраска" },
    ],
  },
  {
    href: "/parts",
    label: "Запчасти",
    children: [
      { href: "/parts", label: "Все запчасти" },
      { href: "/parts?condition=NEW", label: "Новые" },
      { href: "/parts?condition=USED_CONTRACT", label: "Контрактные" },
      { href: "/parts#categories", label: "Категории" },
      { href: "/parts/bmw", label: "BMW" },
      { href: "/parts#finder", label: "Подбор по автомобилю" },
      { href: "/parts#finder", label: "Поиск по артикулу" },
    ],
  },
  { href: "/donor-cars", label: "Автомобили в разборе" },
  { href: "/services/body-repair", label: "Кузовной ремонт" },
  { href: "/about", label: "О компании" },
  { href: "/contacts", label: "Контакты" },
] as const;

export const footerNav = [
  { href: "/services", label: "Сервис" },
  { href: "/parts", label: "Запчасти" },
  { href: "/donor-cars", label: "Автомобили в разборе" },
  { href: "/about", label: "О компании" },
  { href: "/locations", label: "Адреса" },
  { href: "/contacts", label: "Контакты" },
  { href: "/privacy", label: "Политика конфиденциальности" },
] as const;
