import { donorCars, products } from "@/data/products";
import { partCategories } from "@/data/vehicles";
import type { Product, ProductFilters, ProductSort } from "@/types/commerce";

function normalize(value: string) {
  return value.toLowerCase().replace(/[^a-zа-я0-9]/gi, "");
}

function matchesVehicle(product: Product, filters: ProductFilters) {
  if (!filters.make && !filters.model && !filters.generation) return true;
  return product.compatibility.some((c) => {
    const makeOk =
      !filters.make ||
      c.make.toLowerCase() === filters.make.toLowerCase() ||
      product.brand.toLowerCase() === filters.make.toLowerCase();
    const modelOk =
      !filters.model ||
      (c.model || "").toLowerCase().includes(filters.model.toLowerCase());
    const genOk =
      !filters.generation ||
      (c.generation || "")
        .toLowerCase()
        .includes(filters.generation.toLowerCase());
    return makeOk && modelOk && genOk;
  });
}

function matchesQuery(product: Product, q?: string) {
  if (!q?.trim()) return true;
  const needle = normalize(q);
  const hay = normalize(
    [
      product.name,
      product.sku,
      ...product.oemNumbers,
      ...(product.crossNumbers || []),
      product.manufacturer || "",
      product.engine || "",
      product.brand,
      ...product.compatibility.map((c) =>
        [c.make, c.model, c.generation, c.engine].filter(Boolean).join(" ")
      ),
    ].join(" ")
  );
  return hay.includes(needle);
}

function sortProducts(list: Product[], sort: ProductSort) {
  const copy = [...list];
  switch (sort) {
    case "price_asc":
      return copy.sort((a, b) => a.price - b.price);
    case "price_desc":
      return copy.sort((a, b) => b.price - a.price);
    case "newest":
      return copy.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    case "availability":
      return copy.sort((a, b) => {
        const rank = (s: Product["stock"]) =>
          s === "IN_STOCK" ? 0 : s === "ORDER" ? 1 : 2;
        return rank(a.stock) - rank(b.stock);
      });
    case "popular":
    default:
      return copy;
  }
}

export type CatalogResult = {
  items: Product[];
  total: number;
};

export const commerceRepository = {
  getCategories() {
    return partCategories;
  },

  getProductBySlug(slug: string) {
    return products.find((p) => p.slug === slug) || null;
  },

  getProductById(id: string) {
    return products.find((p) => p.id === id) || null;
  },

  getDonorCars() {
    return donorCars;
  },

  getDonorBySlug(slug: string) {
    return donorCars.find((d) => d.slug === slug) || null;
  },

  getProductsByDonor(donorId: string) {
    return products.filter((p) => p.donorCarId === donorId);
  },

  search(
    filters: ProductFilters = {},
    sort: ProductSort = "popular"
  ): CatalogResult {
    let list = products.filter((p) => p.stock !== "SOLD");

    if (filters.condition && filters.condition !== "ALL") {
      list = list.filter((p) => p.condition === filters.condition);
    }
    if (filters.stock && filters.stock !== "ALL") {
      list = list.filter((p) => p.stock === filters.stock);
    }
    if (filters.category) {
      list = list.filter(
        (p) =>
          p.categoryId === filters.category ||
          partCategories.find((c) => c.slug === filters.category)?.id ===
            p.categoryId
      );
    }
    if (filters.manufacturer) {
      list = list.filter(
        (p) =>
          (p.manufacturer || "").toLowerCase() ===
          filters.manufacturer!.toLowerCase()
      );
    }
    if (filters.side) {
      list = list.filter((p) => p.side === filters.side);
    }
    if (typeof filters.priceFrom === "number") {
      list = list.filter((p) => p.price >= filters.priceFrom!);
    }
    if (typeof filters.priceTo === "number") {
      list = list.filter((p) => p.price <= filters.priceTo!);
    }
    if (filters.donorCarId) {
      list = list.filter((p) => p.donorCarId === filters.donorCarId);
    }

    list = list.filter((p) => matchesVehicle(p, filters));
    list = list.filter((p) => matchesQuery(p, filters.q));

    return { items: sortProducts(list, sort), total: list.length };
  },

  searchSuggest(q: string) {
    const { items } = this.search({ q }, "popular");
    const categories = partCategories.filter((c) =>
      normalize(c.name).includes(normalize(q))
    );
    const donors = donorCars.filter((d) =>
      normalize(`${d.make} ${d.model} ${d.generation || ""}`).includes(
        normalize(q)
      )
    );
    return {
      products: items.slice(0, 6),
      categories: categories.slice(0, 4),
      donors: donors.slice(0, 4),
    };
  },

  getRelated(product: Product) {
    const sameVehicle = products.filter(
      (p) =>
        p.id !== product.id &&
        p.compatibility.some((c) =>
          product.compatibility.some(
            (pc) =>
              pc.make === c.make &&
              (!pc.model || !c.model || pc.model === c.model)
          )
        )
    );
    const sameCategory = products.filter(
      (p) => p.id !== product.id && p.categoryId === product.categoryId
    );
    return {
      compatible: sameVehicle.slice(0, 4),
      sameCategory: sameCategory.slice(0, 4),
      donorProducts: product.donorCarId
        ? products.filter(
            (p) => p.donorCarId === product.donorCarId && p.id !== product.id
          )
        : [],
    };
  },

  latest(limit = 8) {
    return [...products]
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .slice(0, limit);
  },
};

export type CommerceRepository = typeof commerceRepository;
