import {useEffect, useState} from "react";
import type {ReactNode} from "react";
import {initialLanguage, LanguageContext, saveLanguage} from "./language.ts";
import type {Language} from "./language.ts";
import {ui} from "./strings.ts";

export default function LanguageProvider({children}: { children: ReactNode }) {
    const [language, setLanguage] = useState<Language>(initialLanguage);

    // keep <html lang>, title, description and the saved choice in sync
    useEffect(() => {
        document.documentElement.lang = language;
        document.title = ui.pageTitle[language];
        document.querySelector('meta[name="description"]')?.setAttribute("content", ui.pageDescription[language]);
        saveLanguage(language);
    }, [language]);

    return (
        <LanguageContext.Provider value={{language, setLanguage}}>
            {children}
        </LanguageContext.Provider>
    );
}
