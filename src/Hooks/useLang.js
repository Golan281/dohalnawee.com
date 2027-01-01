import { useEffect, useState } from "react";
import { multiLangText } from "../lib/multiLang";

const STORAGE_KEY = "lang";

// localStorage throws when the browser blocks site data
const readSavedLang = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return Object.hasOwn(multiLangText, saved) ? saved : "he";
  } catch {
    return "he";
  }
};

export const useLang = () => {
  const [lang, setLang] = useState(readSavedLang);
  const currentLang = multiLangText[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = currentLang.dir;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // The choice just won't survive a refresh
    }
  }, [lang, currentLang]);

  return { currentLang, setLang };
};
