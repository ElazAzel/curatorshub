import { format, formatDistanceToNowStrict } from "date-fns";
import { ru } from "date-fns/locale";

export function formatDate(value: string) {
  return format(new Date(value), "d MMM yyyy", { locale: ru });
}

export function formatShortDate(value: string) {
  return format(new Date(value), "d MMM", { locale: ru });
}

export function formatDateTime(value: string) {
  return format(new Date(value), "d MMM, HH:mm", { locale: ru });
}

export function formatRelative(value: string) {
  return formatDistanceToNowStrict(new Date(value), {
    locale: ru,
    addSuffix: true,
  });
}

export function formatPercent(value: number) {
  return new Intl.NumberFormat("ru-RU", {
    maximumFractionDigits: 0,
    style: "percent",
  }).format(value / 100);
}
