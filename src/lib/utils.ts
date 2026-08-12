import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPhoneDisplay(phone: string) {
  return phone;
}

export function telHref(phone: string) {
  return `tel:${phone.replace(/\D/g, "")}`;
}
