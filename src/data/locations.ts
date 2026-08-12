export type Location = {
  id: string;
  name: string;
  shortName: string;
  address: string;
  addressFull: string;
  area: string;
  features: string[];
  image: string;
  mapUrl: string;
  phones: { display: string; href: string }[];
};

export const locations: Location[] = [
  {
    id: "transportny",
    name: "Сервис на Транспортном",
    shortName: "Транспортный",
    address: "Транспортный переулок, 10М",
    addressFull: "Санкт-Петербург, Транспортный переулок, 10М",
    area: "1 200 м²",
    features: [
      "5 подъёмников",
      "Малярно-кузовной участок",
      "Пост электрики и дооснащения",
      "Оснащение для сложных ремонтов",
      "Зона ожидания",
      "Магазин запчастей",
      "Пн–Пт 10:00–21:00 · Сб–Вс 11:00–20:00",
    ],
    image: "/images/gallery/gallery-04.jpg",
    mapUrl:
      "https://yandex.ru/maps/?text=%D0%A1%D0%B0%D0%BD%D0%BA%D1%82-%D0%9F%D0%B5%D1%82%D0%B5%D1%80%D0%B1%D1%83%D1%80%D0%B3%2C%20%D0%A2%D1%80%D0%B0%D0%BD%D1%81%D0%BF%D0%BE%D1%80%D1%82%D0%BD%D1%8B%D0%B9%20%D0%BF%D0%B5%D1%80%D0%B5%D1%83%D0%BB%D0%BE%D0%BA%2C%2010%D0%9C",
    phones: [
      { display: "8 (812) 777-12-72", href: "tel:+78127771272" },
      { display: "8 (921) 915-34-24", href: "tel:+79219153424" },
    ],
  },
  {
    id: "krasnoputilovskaya",
    name: "Сервис на Краснопутиловской",
    shortName: "Краснопутиловская",
    address: "Краснопутиловская ул., 65 к2в",
    addressFull: "Санкт-Петербург, ул. Краснопутиловская, д. 65 к2в",
    area: "500 м²",
    features: [
      "4 подъёмника",
      "Стенд развал-схождения",
      "Зона ожидания",
    ],
    image: "/images/gallery/gallery-09.jpg",
    mapUrl:
      "https://yandex.ru/maps/?text=%D0%A1%D0%B0%D0%BD%D0%BA%D1%82-%D0%9F%D0%B5%D1%82%D0%B5%D1%80%D0%B1%D1%83%D1%80%D0%B3%2C%20%D0%9A%D1%80%D0%B0%D1%81%D0%BD%D0%BE%D0%BF%D1%83%D1%82%D0%B8%D0%BB%D0%BE%D0%B2%D1%81%D0%BA%D0%B0%D1%8F%20%D1%83%D0%BB.%2C%2065%D0%BA2",
    phones: [
      { display: "8 (812) 777-12-72", href: "tel:+78127771272" },
      { display: "8 (921) 915-34-24", href: "tel:+79219153424" },
    ],
  },
];

export function getLocation(id: string) {
  return locations.find((l) => l.id === id);
}
