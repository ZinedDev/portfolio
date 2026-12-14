import {createContext, useContext} from "react";

export type Language = "de" | "en";
export type Localized = Record<Language, string>;

type LanguageContextValue = {
    language: Language;
    setLanguage: (language: Language) => void;
    // true while the page fades out before the language changes
    fading: boolean;
};

// classes for content that should fade softly when the language changes
// fade out quickly, fade back in a bit slower so the switch feels soft
export const FADE_OUT_MS = 300;
export const fadeClasses = (fading: boolean) =>
    `transition-opacity motion-reduce:transition-none ${fading ? "opacity-0 duration-300 ease-in" : "opacity-100 duration-500 ease-out"}`;

export const LanguageContext = createContext<LanguageContextValue>({
    language: "en",
    setLanguage: () => {},
    fading: false,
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
