import { format } from "date-fns";
import { enUS, tr } from "date-fns/locale";

type SupportedLocale = "tr" | "en";

const localeMap = {
  tr,
  en: enUS,
} as const;

export const formatDateTime = (
  value: Date | string | number,
  locale: SupportedLocale = "tr",
): string => {
  const localeValue = localeMap[locale];
  return format(new Date(value), "dd MMM yyyy HH:mm", { locale: localeValue });
};
