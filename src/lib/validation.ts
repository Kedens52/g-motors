import { z } from "zod";

export const bookingSchema = z.object({
  brandModel: z
    .string()
    .trim()
    .min(2, "Укажите марку и модель")
    .max(100, "Слишком длинное значение"),
  service: z.string().trim().min(1, "Выберите услугу"),
  location: z.string().trim().min(1, "Выберите сервис"),
  name: z
    .string()
    .trim()
    .min(2, "Укажите имя")
    .max(80, "Слишком длинное имя"),
  phone: z
    .string()
    .trim()
    .min(10, "Укажите телефон")
    .regex(/^[\d+\s()-]+$/, "Некорректный телефон"),
  comment: z.string().trim().max(1000, "Слишком длинный комментарий").optional(),
  consent: z
    .boolean()
    .refine((v) => v === true, {
      message: "Необходимо согласие на обработку персональных данных",
    }),
});

export type BookingInput = z.infer<typeof bookingSchema>;

export function normalizePhone(value: string) {
  const digits = value.replace(/\D/g, "");
  if (digits.length === 11 && (digits.startsWith("8") || digits.startsWith("7"))) {
    return `+7 (${digits.slice(1, 4)}) ${digits.slice(4, 7)}-${digits.slice(7, 9)}-${digits.slice(9, 11)}`;
  }
  if (digits.length === 10) {
    return `+7 (${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6, 8)}-${digits.slice(8, 10)}`;
  }
  return value;
}
