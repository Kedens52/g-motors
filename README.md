# G-Motors

Новый production-ready сайт специализированного сервиса BMW **G-Motors** (Санкт-Петербург).

## Стек

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS 4
- Framer Motion (точечно)
- Zod

## Запуск

```bash
npm install
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000).

## Заявки

`POST /api/booking` принимает заявки формы.

Для доставки во внешнюю систему задайте:

```env
BOOKING_WEBHOOK_URL=https://example.com/webhook
```

Без webhook в development заявки логируются в консоль.

## Примечания по контенту

Исходный сайт использован только как источник фактов. См. `src/data/site.ts` → `verificationNotes`.
