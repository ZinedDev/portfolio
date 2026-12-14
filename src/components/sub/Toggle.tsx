import {moonIcon, sunIcon} from "../../assets";
import {useEffect, useRef, useState} from "react";
import type {ReactNode} from "react";
import {motion} from "framer-motion";
import {useLanguage} from "../../i18n/language.ts";
import {ui} from "../../i18n/strings.ts";

interface ToggleProps {
    children: ReactNode;
}

export default function Toggle({children}: ToggleProps) {
    const {language, setLanguage, t} = useLanguage();
    const [darkTheme, setDarkTheme] = useState<boolean>(() => {
        const savedTheme = localStorage.getItem("darkTheme");
        if (savedTheme !== null) return JSON.parse(savedTheme);
        return window.matchMedia("(prefers-color-scheme: dark)").matches;
    });
    const mainRef = useRef<HTMLElement>(null);

    // keep the DOM class and localStorage in sync with the current theme
    useEffect(() => {
        mainRef.current?.classList.toggle("dark", darkTheme);
        localStorage.setItem("darkTheme", JSON.stringify(darkTheme));
    }, [darkTheme]);

    const toggleTheme = () => setDarkTheme((isDark) => !isDark);

    return (
        <main ref={mainRef}>
            {/* look at App.css for theme-mode class */}
            <div className={"theme-mode"}>
                <div
                    className={"max-w-300 max-xl:w-full mx-auto flex justify-center max-xl:px-22.5 max-sm:pl-20 max-sm:pr-2 overflow-hidden"}>
                    <button
                        onClick={toggleTheme}
                        aria-label={t(darkTheme ? ui.toLightMode : ui.toDarkMode)}
                        className={"fixed right-7 top-1 text-gray-900 hover:text-gray-800 dark:text-yellow-600 dark:hover:text-yellow-500 transition-colors duration-500 z-50"}>
                        <motion.span
                            animate={{scale: darkTheme ? 1 : 0}}
                            className={"absolute block rounded-full bg-amber-100 dark:bg-zinc-800 transition-colors duration-500 p-0 text-4xl"}
                        >
                            {moonIcon}
                        </motion.span>
                        <motion.span
                            animate={{scale: darkTheme ? 0 : 1, animationDuration: 0.5}}
                            className={"absolute block rounded-full bg-amber-100 dark:bg-zinc-800 transition-colors duration-500 p-0 text-4xl"}
                        >
                            {sunIcon}
                        </motion.span>
                    </button>
                    <button
                        onClick={() => setLanguage(language === "de" ? "en" : "de")}
                        aria-label={t(ui.switchLanguage)}
                        title={t(ui.switchLanguage)}
                        className={"fixed right-16 top-2 z-50 flex items-center gap-x-1 rounded-full border border-yellow-600 bg-amber-100 dark:bg-zinc-800 px-2 py-0.5 text-xs tracking-wider transition-colors duration-500"}
                    >
                        <span className={language === "de" ? "font-semibold text-red-600 dark:text-red-400" : "text-gray-500 dark:text-gray-400"}>DE</span>
                        <span aria-hidden="true" className={"text-gray-400"}>|</span>
                        <span className={language === "en" ? "font-semibold text-red-600 dark:text-red-400" : "text-gray-500 dark:text-gray-400"}>EN</span>
                    </button>
                    {children}
                </div>
            </div>
        </main>
    )
}