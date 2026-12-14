import type {Localized} from "./language.ts";

// UI texts that are not part of the content data in assets/index.tsx
export const ui = {
    pageTitle: {
        de: "Deniz Waßmuth | Junior-Entwickler (Java, React, Unreal Engine)",
        en: "Deniz Waßmuth | Junior Developer (Java, React, Unreal Engine)",
    },
    pageDescription: {
        de: "Portfolio von Deniz Waßmuth, Junior-Entwickler aus Hamburg: Full-Stack-Web-Apps mit Java, Spring und React sowie Spiele mit Unreal Engine und C++.",
        en: "Portfolio of Deniz Waßmuth, junior developer from Hamburg: full stack web apps with Java, Spring and React, and games with Unreal Engine and C++.",
    },
    loading: {de: "Lädt …", en: "Loading..."},
    heroRole: {
        de: "Junior-Entwickler · Java & React · Unreal Engine & C++",
        en: "Junior Developer · Java & React · Unreal Engine & C++",
    },
    heroLocation: {de: "Hamburg, Deutschland", en: "Hamburg, Germany"},
    talkToMe: {de: "Sprich mich an", en: "Talk to me"},
    aboutHeading: {de: "Über mich", en: "About Me"},
    download: {de: "Lebenslauf (englisch)", en: "Download CV"},
    skillsHeading: {de: "Kenntnisse", en: "Skills"},
    projectsHeading: {de: "Projekte", en: "Projects"},
    filterAll: {de: "Alle", en: "All"},
    showDetails: {de: "Details anzeigen", en: "show details"},
    screenshotOf: {de: "Screenshot von", en: "Screenshot of"},
    contactHeading: {de: "Kontakt", en: "Get in touch!"},
    contactIntro: {
        de: "Ich freue mich, von dir zu hören. Am schnellsten erreichst du mich per E-Mail oder über LinkedIn.",
        en: "I am happy to hear from you. The quickest way to reach me is by e-mail or on LinkedIn.",
    },
    questionsHeading: {de: "Fragen & Antworten", en: "Questions & Answers"},
    legalNav: {de: "Rechtliches", en: "Legal"},
    imprint: {de: "Impressum", en: "Legal notice"},
    privacy: {de: "Datenschutz", en: "Privacy policy"},
    imprintHref: {de: "/impressum.html", en: "/legal-notice.html"},
    privacyHref: {de: "/datenschutz.html", en: "/privacy.html"},
    toLightMode: {de: "Zum hellen Modus wechseln", en: "Switch to light mode"},
    toDarkMode: {de: "Zum dunklen Modus wechseln", en: "Switch to dark mode"},
    switchLanguage: {de: "Switch to English", en: "Auf Deutsch umschalten"},
} satisfies Record<string, Localized>;
