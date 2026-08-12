# Миграция с Bazon (gmotorszap.ru)

## Текущий стек магазина

- Витрина: Nuxt на платформе **Bazon**
- Продуктовые URL: `/autopart-product/{externalId}/`
- Брендовые URL: `/bmw/`, `/bmw/5-series/` (поколения через селекторы)
- CDN фото: `*.selcdn.net/pub/c1950/productphoto/...`

## Карта Next.js

| Было (Bazon) | Стало (G-Motors Next) |
|---|---|
| `https://gmotorszap.ru/` | `/parts` |
| `/bmw/` | `/parts/bmw` |
| `/bmw/5-series/` | `/parts/bmw/5-series` |
| `/bmw/5-series/` + generation | `/parts/bmw/5-series/{generation}` |
| `/avtodonory/` | `/donor-cars` |
| `/oplata-i-dostavka/` | `/parts/delivery` |
| `/rezerv-i-vozvrat/` | `/parts/returns` |
| `/autopart-product/{externalId}/` | `/parts/{slug}` (через `legacyUrl` / redirectMap) |

Источник redirect map: `src/lib/commerce/bazon/client.ts` → `redirectMap`.

## Seed-данные

Каталог сейчас заполнен seed из живых карточек Bazon:

- `src/data/products.ts` — товары + `commerceConfig`
- `src/data/vehicles.ts` — дерево марок/моделей/поколений + `partCategories`
- `src/lib/commerce/repository.ts` — поиск / related / donors

Поля seed (OEM, цена, комментарий продавца, фото) взяты из исходного магазина — без выдуманных рейтингов и цен.

## Разрешение конфликтов URL

- `/parts/[slug]` — сначала товар по `slug`, иначе каталог марки из `vehicleTree`
- `/parts/[slug]/[model]` и `/parts/[slug]/[model]/[generation]` — SEO-пути автомобиля
- Статические `/parts/delivery`, `/parts/returns` приоритетнее динамических сегментов

## План production-sync

1. Получить API-креды Bazon у клиента
2. Реализовать `fetchCatalog()` / `fetchProduct()` / `fetchDonors()` в `src/lib/commerce/bazon/client.ts`
3. Маппинг payload → `Product` / `DonorCar` (mapper)
4. Заменить memory seed в repository на синхронизированное хранилище
5. Сохранить `legacyUrl` и `redirectMap` для 301

## API приёма заявок (текущий сайт)

- `POST /api/vin-request`
- `POST /api/orders` — in-memory Map + номер `GM-XXXX`
- `POST /api/install-request`
- `POST /api/booking` — запись в сервис

Webhook-переменные: `BOOKING_WEBHOOK_URL`, `VIN_REQUEST_WEBHOOK_URL`, `INSTALL_REQUEST_WEBHOOK_URL`.
