import ar from "@/translation/ar.json";
import en from "@/translation/en.json";
import he from "@/translation/he.json";
import ja from "@/translation/ja.json";
import ko from "@/translation/ko.json";
import pt from "@/translation/pt.json";
import th from "@/translation/th.json";
import zh from "@/translation/zh.json";

import { getLocales } from "expo-localization";
import { I18n } from "i18n-js";

export const deviceLanguage = getLocales()?.[0]?.languageCode ?? "en";

export const i18n = new I18n({
  ar,
  en,
  he,
  ja,
  ko,
  pt,
  th,
  zh,
});

i18n.defaultLocale = deviceLanguage;
i18n.locale = deviceLanguage;

export function changeLanguage(lang: string) {
  i18n.locale = lang;
}

export const availableLanguages = Object.keys({
  ar,
  en,
  he,
  ja,
  ko,
  pt,
  th,
  zh,
});
