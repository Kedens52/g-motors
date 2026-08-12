/**
 * Bazon integration layer (gmotorszap.ru).
 *
 * Current shop stack: Nuxt storefront on Bazon.
 * Product URLs: /autopart-product/{externalId}/
 * Brand URLs: /bmw/, /bmw/5-series/, generations via selectors.
 * Photos CDN: *.selcdn.net/pub/c1950/productphoto/...
 *
 * Next steps for production sync:
 * 1. Obtain Bazon API credentials from the client.
 * 2. Implement fetchCatalog()/fetchProduct()/fetchDonors() here.
 * 3. Map Bazon payloads via mapper.ts into Product / DonorCar.
 * 4. Replace memory seed in repository with synced storage.
 * 5. Keep legacyUrl for 301 redirects.
 */

export type BazonCredentials = {
  apiUrl?: string;
  token?: string;
  companyId?: string;
};

export async function fetchBazonCatalog(creds: BazonCredentials) {
  void creds;
  throw new Error(
    "Bazon API credentials are not configured. Use commerceRepository seed until sync is enabled."
  );
}

export const redirectMap: { old: string; next: string }[] = [
  { old: "https://gmotorszap.ru/", next: "/parts" },
  { old: "https://gmotorszap.ru/bmw/", next: "/parts/bmw" },
  { old: "https://gmotorszap.ru/bmw/5-series/", next: "/parts/bmw/5-series" },
  { old: "https://gmotorszap.ru/avtodonory/", next: "/donor-cars" },
  { old: "https://gmotorszap.ru/oplata-i-dostavka/", next: "/parts/delivery" },
  { old: "https://gmotorszap.ru/rezerv-i-vozvrat/", next: "/parts/returns" },
  {
    old: "https://gmotorszap.ru/autopart-product/0100000064afc99ece0ff224/",
    next: "/parts/vkladyshi-korennye-bmw-n57d30-11217803498",
  },
  {
    old: "https://gmotorszap.ru/autopart-product/0100000064afc99ece0ff3ce/",
    next: "/parts/fara-led-bmw-7-g11-g12-63117408719",
  },
];
