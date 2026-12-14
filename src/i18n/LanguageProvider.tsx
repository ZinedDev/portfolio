import {useEffect, useRef, useState} from "react";
import type {ReactNode} from "react";
import {initialLanguage, LanguageContext, saveLanguage} from "./language.ts";
import type {Language} from "./language.ts";
import {ui} from "./strings.ts";

const FADE_MS = 200;

export default function LanguageProvider({children}: { children: ReactNode }) {
    const [language, setLanguage] = useState<Language>(initialLanguage);
    const [fading, setFading] = useState(false);
    const timer = useRef<number | undefined>(undefined);

    // keep <html lang>, title, description and the saved choice in sync
    useEffect(() => {
        document.documentElement.lang = language;
        document.title = ui.pageTitle[language];
        document.querySelector('meta[name="description"]')?.setAttribute("content", ui.pageDescription[language]);
        saveLanguage(language);
    }, [language]);

    useEffect(() => () => window.clearTimeout(timer.current), []);

    // fade out, swap the texts, fade back in (instant for reduced motion)
    const switchLanguage = (next: Language) => {
        if (next === language) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            setLanguage(next);
            return;
        }
        setFading(true);
        window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => {
            setLanguage(next);
            setFading(false);
        }, FADE_MS);
    };

    return (
        <LanguageContext.Provider value={{language, setLanguage: switchLanguage, fading}}>
            {children}
        </LanguageContext.Provider>
    );
}
