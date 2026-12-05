"use client";

import { useMemo, useSyncExternalStore } from "react";
import { Cormorant_Garamond, Cormorant_SC, Great_Vibes } from "next/font/google";

export const script = Great_Vibes({
  weight: "400",
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
});
export const serif = Cormorant_Garamond({
  weight: ["400", "500"],
  style: ["normal", "italic"],
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
});
export const caps = Cormorant_SC({
  weight: "400",
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
});

export type Lang = "ru" | "ky";

export type Invitation = {
  bride: string;
  groom: string;
  date: string;
  time: string;
  venue: string;
  address: string;
  message: string;
  photo: string | null;
};

const DEFAULTS: Invitation = {
  bride: "Малика",
  groom: "Эрмек",
  date: "2027-06-20",
  time: "17:00",
  venue: "Ресторан Улуу-Тоо",
  address: "г. Бишкек",
  message: "",
  photo: null,
};

// Текст по умолчанию из формы /create: для него есть перевод.
const FORM_MESSAGE =
  "С огромной радостью приглашаем вас разделить с нами самый счастливый день нашей жизни!";

export const isCustomMessage = (message: string) =>
  message.trim() !== "" && message !== FORM_MESSAGE;

const LANG_EVENT = "suiunchu-lang";
const subscribe = (notify: () => void) => {
  window.addEventListener(LANG_EVENT, notify);
  return () => window.removeEventListener(LANG_EVENT, notify);
};

// Данные из формы /create
export function useInvitation(): Invitation {
  const raw = useSyncExternalStore(
    subscribe,
    () => sessionStorage.getItem("suiunchu-invitation"),
    () => null
  );

  return useMemo(() => {
    if (!raw) return DEFAULTS;
    try {
      const saved = JSON.parse(raw) as Partial<Invitation>;
      return {
        ...DEFAULTS,
        ...saved,
        bride: saved.bride || DEFAULTS.bride,
        groom: saved.groom || DEFAULTS.groom,
        date: saved.date || DEFAULTS.date,
        time: saved.time || DEFAULTS.time,
        venue: saved.venue || DEFAULTS.venue,
      };
    } catch {
      return DEFAULTS;
    }
  }, [raw]);
}

export function useLang() {
  const lang = useSyncExternalStore<Lang>(
    subscribe,
    () => (sessionStorage.getItem(LANG_EVENT) === "ky" ? "ky" : "ru"),
    () => "ru"
  );

  const setLang = (next: Lang) => {
    sessionStorage.setItem(LANG_EVENT, next);
    window.dispatchEvent(new Event(LANG_EVENT));
  };

  return [lang, setLang] as const;
}

const MONTHS = {
  ru: ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"],
  ky: ["январь", "февраль", "март", "апрель", "май", "июнь", "июль", "август", "сентябрь", "октябрь", "ноябрь", "декабрь"],
};

export function formatDate(date: Date, lang: Lang, withYear = true) {
  const day = date.getUTCDate();
  const month = MONTHS[lang][date.getUTCMonth()];
  const year = date.getUTCFullYear();

  if (lang === "ky") {
    return withYear ? `${year}-жылдын ${day}-${month}` : `${day}-${month}`;
  }
  return withYear ? `${day} ${month} ${year} года` : `${day} ${month}`;
}
