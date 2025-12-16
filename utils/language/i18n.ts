import en from "@/translation/en.json";
import pt from "@/translation/pt.json";
import { getLocales } from "expo-localization";
import { I18n } from "i18n-js";

export const deviceLanguage = getLocales()?.[0]?.languageCode ?? "en";

export const i18n = new I18n({
  pt,
  en,
});

i18n.defaultLocale = deviceLanguage;
i18n.locale = deviceLanguage;

export function changeLanguage(lang: string) {
  i18n.locale = lang;
}

export const availableLanguages = Object.keys({ en, pt });
