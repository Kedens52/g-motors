import type { Category, VehicleNode } from "@/types/commerce";

export const partCategories: Category[] = [
  { id: "engine", slug: "engine", name: "Двигатель" },
  { id: "transmission", slug: "transmission", name: "Трансмиссия" },
  { id: "suspension", slug: "suspension", name: "Подвеска" },
  { id: "brakes", slug: "brakes", name: "Тормозная система" },
  { id: "body", slug: "body", name: "Кузов" },
  { id: "optics", slug: "optics", name: "Оптика" },
  { id: "interior", slug: "interior", name: "Салон" },
  { id: "electrical", slug: "electrical", name: "Электрика" },
  { id: "cooling", slug: "cooling", name: "Система охлаждения" },
  { id: "steering", slug: "steering", name: "Рулевое управление" },
  { id: "exhaust", slug: "exhaust", name: "Выхлопная система" },
  { id: "wheels", slug: "wheels", name: "Колеса" },
  { id: "multimedia", slug: "multimedia", name: "Мультимедиа" },
  { id: "other", slug: "other", name: "Прочее" },
];

/** Vehicle taxonomy derived from gmotorszap.ru brand/model/generation selectors */
export const vehicleTree: VehicleNode[] = [
  {
    slug: "bmw",
    name: "BMW",
    children: [
      {
        slug: "1-series",
        name: "1-Series",
        children: [
          { slug: "f40", name: "F40" },
          { slug: "f20", name: "F20" },
          { slug: "e87", name: "E87" },
        ],
      },
      {
        slug: "3-series",
        name: "3-Series",
        children: [
          { slug: "g20", name: "G20" },
          { slug: "f30", name: "F30" },
          { slug: "e90", name: "E90" },
          { slug: "e46", name: "E46" },
        ],
      },
      {
        slug: "5-series",
        name: "5-Series",
        children: [
          { slug: "g60", name: "G60" },
          { slug: "g30", name: "G30" },
          { slug: "f10", name: "F10" },
          { slug: "e60", name: "E60" },
        ],
      },
      {
        slug: "7-series",
        name: "7-Series",
        children: [
          { slug: "g70", name: "G70" },
          { slug: "g11", name: "G11/G12" },
          { slug: "f01", name: "F01/F02" },
        ],
      },
      {
        slug: "x5",
        name: "X5",
        children: [
          { slug: "g05", name: "G05" },
          { slug: "f15", name: "F15" },
          { slug: "e70", name: "E70" },
        ],
      },
      {
        slug: "x6",
        name: "X6",
        children: [
          { slug: "g06", name: "G06" },
          { slug: "f16", name: "F16" },
        ],
      },
      {
        slug: "x7",
        name: "X7",
        children: [{ slug: "g07", name: "G07" }],
      },
    ],
  },
  {
    slug: "mercedes-benz",
    name: "Mercedes-Benz",
    children: [
      { slug: "c-class", name: "C-Class", children: [{ slug: "w205", name: "W205" }] },
      { slug: "e-class", name: "E-Class", children: [{ slug: "w213", name: "W213" }] },
      { slug: "s-class", name: "S-Class", children: [{ slug: "w222", name: "W222" }] },
    ],
  },
  {
    slug: "mini",
    name: "Mini",
    children: [{ slug: "cooper", name: "Cooper", children: [{ slug: "f56", name: "F56" }] }],
  },
  {
    slug: "audi",
    name: "Audi",
    children: [{ slug: "a6", name: "A6", children: [{ slug: "c7", name: "C7" }] }],
  },
];

export function findVehiclePath(make?: string, model?: string, generation?: string) {
  const makeNode = vehicleTree.find(
    (m) => m.slug === make?.toLowerCase() || m.name.toLowerCase() === make?.toLowerCase()
  );
  if (!makeNode) return null;
  const modelNode = makeNode.children?.find(
    (m) => m.slug === model?.toLowerCase() || m.name.toLowerCase() === model?.toLowerCase()
  );
  const generationNode = modelNode?.children?.find(
    (g) =>
      g.slug === generation?.toLowerCase() ||
      g.name.toLowerCase() === generation?.toLowerCase() ||
      g.name.toLowerCase().includes((generation || "").toLowerCase())
  );
  return { make: makeNode, model: modelNode, generation: generationNode };
}
