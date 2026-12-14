import {createContext, useContext} from "react";

export type Language = "de" | "en";
export type Localized = Record<Language, string>;

type LanguageContextValue = {
    language: Language;
    setLanguage: (language: Language) => void;
};

export const LanguageContext = createContext<LanguageContextValue>({
    language: "en",
    setLanguage: () => {},
});

const STORAGE_KEY = "language";

// order: ?lang= in the URL (used by the legal pages), saved choice, browser language
export function initialLanguage(): Language {
    const fromUrl = new URLSearchParams(window.location.search).get("lang");
    if (fromUrl === "de" || fromUrl === "en") return fromUrl;
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "de" || saved === "en") return saved;
    return navigator.language.toLowerCase().startsWith("de") ? "de" : "en";
}

export function saveLanguage(language: Language) {
    localStorage.setItem(STORAGE_KEY, language);
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    const t = (text: Localized) => text[context.language];
    return {...context, t};
}
