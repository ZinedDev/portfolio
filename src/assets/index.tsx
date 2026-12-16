import type {ReactElement} from 'react'
import type {Localized} from '../i18n/language.ts'
// Hero
// import InstagramLineIcon from 'remixicon-react/InstagramLineIcon'
// import FacebookCircleLineIcon from 'remixicon-react/FacebookCircleLineIcon'
// import DribbbleLineIcon from 'remixicon-react/DribbbleLineIcon'
//import YoutubeLineIcon from 'remixicon-react/YoutubeLineIcon'
import GithubLineIcon from 'remixicon-react/GithubLineIcon'
import LinkedinLineIcon from 'remixicon-react/LinkedinLineIcon'
import AtIcon from 'remixicon-react/AtLineIcon'

export const heroIcons = [

    // <InstagramLineIcon />,
    // <FacebookCircleLineIcon />,
    // <DribbbleLineIcon />,
    // <YoutubeLineIcon />,

    {
        id: 'mailto:deniz.wassmuth@gmail.com',
        icon: <AtIcon />,
        label: {de: 'E-Mail', en: 'E-mail'},
    },
    {
        id: 'https://github.com/zineddev',
        icon: <GithubLineIcon />,
        label: {de: 'GitHub', en: 'GitHub'},
    },
    {
        id: 'https://linkedin.com/in/denizwassmuth',
        icon: <LinkedinLineIcon />,
        label: {de: 'LinkedIn', en: 'LinkedIn'},
    },
]

// Contact
import MailLineIcon from 'remixicon-react/MailLineIcon'

export const contactLinks = [
    {
        label: {de: 'E-Mail', en: 'E-mail'},
        text: 'deniz.wassmuth@gmail.com',
        href: 'mailto:deniz.wassmuth@gmail.com',
        icon: <MailLineIcon />,
    },
    {
        label: {de: 'LinkedIn', en: 'LinkedIn'},
        text: 'linkedin.com/in/denizwassmuth',
        href: 'https://linkedin.com/in/denizwassmuth',
        icon: <LinkedinLineIcon />,
    },
    {
        label: {de: 'GitHub', en: 'GitHub'},
        text: 'github.com/zineddev',
        href: 'https://github.com/zineddev',
        icon: <GithubLineIcon />,
    },
]

// About Me
import WindowLineIcon from "remixicon-react/WindowLineIcon";
import GamepadLineIcon from "remixicon-react/GamepadLineIcon";
import ClipboardLineIcon from "remixicon-react/ClipboardLineIcon";
import RunLineIcon from "remixicon-react/RunLineIcon";

export const professions: {title: Localized; icon: ReactElement; text: Localized}[] = [
    {
        title: {de: 'Spieleentwicklung', en: 'Game Dev'},
        icon: <GamepadLineIcon />,
        text: {
            en: 'In late 2020 I started teaching myself programming alongside my job, with a focus on making games. ' +
                'For a long time I worked mainly with C++ and Unreal Engine on my own game projects. I feel comfortable programming gameplay mechanics and working with Blueprints, Niagara effects, materials and Animation Blueprints. ' +
                'Currently I am expanding my knowledge on profiling and performance optimization. There is a small game in the works, and I am excited to share it with you soon!',
            de: 'Ende 2020 habe ich angefangen, mir nebenberuflich das Programmieren beizubringen, mit Fokus auf Spieleentwicklung. ' +
                'Lange habe ich vor allem mit C++ und der Unreal Engine an eigenen Spieleprojekten gearbeitet. Ich programmiere sicher Gameplay-Mechaniken und arbeite mit Blueprints, Niagara-Effekten, Materials und Animation Blueprints. ' +
                'Aktuell vertiefe ich mein Wissen in Profiling und Performance-Optimierung. Ein kleines Spiel ist in Arbeit, und ich freue mich darauf, es bald zu zeigen!',
        },
    },
    {
        title: {de: 'Webentwicklung', en: 'Web Dev'},
        icon: <WindowLineIcon />,
        text: {
            en: 'At the end of 2025 I shifted my focus towards web and app development. ' +
                'From December 2025 to March 2026 I completed the "Java Developer" training at neuefische GmbH (online, 540 hours of hands-on programming) and received a certificate. ' +
                'Creating this website was a lot of fun and is a testament to my dedication to grow as a developer. ' +
                'I am currently working on several other personal projects, which will soon be presented on this website.',
            de: 'Ende 2025 habe ich meinen Schwerpunkt auf Web- und App-Entwicklung verlegt. ' +
                'Von Dezember 2025 bis März 2026 habe ich die Weiterbildung „Java Developer“ bei der neuefische GmbH absolviert (online, 540 Stunden Programmierpraxis) und mit einem Zertifikat abgeschlossen. ' +
                'Diese Website zu bauen hat viel Spaß gemacht und zeigt, wie ernst es mir damit ist, mich als Entwickler weiterzuentwickeln. ' +
                'Zurzeit arbeite ich an weiteren eigenen Projekten, die bald hier zu sehen sein werden.',
        },
    },
    {
        title: {de: 'Sonderpädagogik', en: 'Special Education'},
        icon: <ClipboardLineIcon />,
        text: {
            en: 'In 2019 I completed my Master of Education in special education at the University of Hamburg, with a focus on learning support and sports as my subject. ' +
                'From 2006 to 2022 I worked in education and social care: as a teacher at schools in Berlin and Hamburg, ' +
                'as a personal assistant for people with disabilities, and in educational care and group leadership at several social institutions.',
            de: '2019 habe ich meinen Master of Education im Lehramt Sonderpädagogik an der Universität Hamburg abgeschlossen, mit dem Förderschwerpunkt Lernen und dem Fach Sport. ' +
                'Von 2006 bis 2022 habe ich in pädagogischen und sozialen Berufen gearbeitet: als Lehrkraft an Schulen in Berlin und Hamburg, ' +
                'als persönlicher Assistent für Menschen mit Behinderung sowie in der pädagogischen Betreuung und Gruppenleitung in verschiedenen sozialen Einrichtungen.',
        },
    },
    {
        title: {de: 'Trainer', en: 'Trainer'},
        icon: <RunLineIcon />,
        text: {
            en: 'Sports was one of my subjects in my teacher training at the University of Hamburg. ' +
                'Since 2018 I have been a capoeira trainer at Capoeira Angola Hamburg Süd e.V. ' +
                'I also enjoy fitness and movement for rehabilitation. ' +
                'My experience in teaching and coaching comes from working with children and adults of all ages.',
            de: 'Sport war eines meiner Fächer im Lehramtsstudium an der Universität Hamburg. ' +
                'Seit 2018 bin ich Capoeira-Trainer bei Capoeira Angola Hamburg Süd e.V. ' +
                'Außerdem beschäftige ich mich mit Fitness und Bewegung für die Rehabilitation. ' +
                'Meine Erfahrung als Trainer und Coach stammt aus der Arbeit mit Kindern und Erwachsenen jeden Alters.',
        },
    },
]

import DownloadLineIcon from 'remixicon-react/DownloadLineIcon'
import ArrowLeftSFillIcon from 'remixicon-react/ArrowLeftSFillIcon'

export const downloadIcon = <DownloadLineIcon />
export const arrowLeftIcon = <ArrowLeftSFillIcon />

export const aboutText: Localized = {
    en: "Well, hello there!? \n" +
        "I am Deniz... thank you for visiting! \n\n" +
        "Below you will find four icons about my experiences, skills and interests. " +
        "On a desktop, simply hover over them with your mouse. On a phone, just tap them.",
    de: "Hallo und herzlich willkommen! \n" +
        "Ich bin Deniz, schön, dass du vorbeischaust! \n\n" +
        "Unten findest du vier Symbole zu meinen Erfahrungen, Fähigkeiten und Interessen. " +
        "Am Desktop fährst du einfach mit der Maus darüber, auf dem Handy tippst du sie an.",
}

// CV download in the About section: hidden for now, button code is kept.
// The old CV (outdated data) was moved to archive/; put an updated PDF into
// public/ under this name before turning the button back on.
export const SHOW_CV_DOWNLOAD = false
export const CV_FILE = '/cv-deniz-wassmuth.pdf'
// End of About Me

// Skills: SVGs extracted once from the tech-stack-icons package (the package itself bundles 690+ icons, ~8.7 MB)
const skillIcons = import.meta.glob<string>('./skills/*.svg', {eager: true, query: '?url', import: 'default'})
const skillIcon = (file: string) => skillIcons[`./skills/${file}.svg`]

export const techStack = [
    {name: 'Unreal Engine', icon: skillIcon('unrealengine')},
    {name: 'C++', icon: skillIcon('cpp')},
    {name: 'Java', icon: skillIcon('java')},
    {name: 'TypeScript', icon: skillIcon('typescript')},
    {name: 'HTML5', icon: skillIcon('html5')},
    {name: 'CSS3', icon: skillIcon('css3')},
    {name: 'TailwindCSS', icon: skillIcon('tailwindcss')},
    {name: 'Rider', icon: skillIcon('rider')},
    {name: 'Visual Studio', icon: skillIcon('visualstudio')},
    {name: 'VS Code', icon: skillIcon('vscode')},
    {name: 'Spring', icon: skillIcon('spring')},
    {name: 'React', icon: skillIcon('react')},
    {name: 'Vite JS', icon: skillIcon('vitejs')},
    {name: 'Motion', icon: skillIcon('motion')},
    {name: 'Claude', icon: skillIcon('claude')},
    {name: 'GitHub', icon: skillIcon('github')},
    {name: 'SonarQube', icon: skillIcon('sonarqube')},
    {name: 'MongoDB', icon: skillIcon('mongodb')},
    {name: 'Postman', icon: skillIcon('postman')},
    {name: 'NPM', icon: skillIcon('npm')},
    {name: 'Vercel', icon: skillIcon('vercel')},
]


// Projects
export type ProjectData = {
    id: string;
    name: Localized;
    desc: Localized;
    url: string;
    width: string;
    height: string;
    tech: string[];
    // optional external link, opened in a new tab
    link?: {href: string; label: Localized};
}

export const projectsData: ProjectData[] = [
    {
        id: 'portfolio',
        name: {de: 'Portfolio', en: 'Portfolio'},
        desc: {
            en: 'This website: bilingual (German and English), with project filter, dark mode and animations. Built with React and TypeScript, Tailwind CSS and Motion.',
            de: 'Diese Website: zweisprachig (Deutsch und Englisch), mit Projektfilter, Dark Mode und Animationen. Gebaut mit React und TypeScript, Tailwind CSS und Motion.',
        },
        url: '/project-portfolio.webp',
        width: '1200',
        height: '800',
        tech: ['TS', 'Tailwind', 'React', 'Vite', 'Motion'],
        link: {href: 'https://github.com/ZinedDev/portfolio', label: {de: 'Code auf GitHub', en: 'Code on GitHub'}},
    },
    {
        id: 'ateliertage',
        name: {de: 'Elbinsel Kunst- und Ateliertage', en: 'Elbinsel Kunst- und Ateliertage'},
        desc: {
            en: 'Website for the 14th Elbinsel Kunst- und Ateliertage 2026 in Hamburg-Wilhelmsburg: about 80 program entries at 17 venues, filterable by neighborhood and location. Static site without a backend, hosted on Vercel.',
            de: 'Website für die 14. Elbinsel Kunst- und Ateliertage 2026 in Hamburg-Wilhelmsburg: rund 80 Programmeinträge an 17 Ausstellungsorten, filterbar nach Stadtteil und Ort. Statische Seite ohne Backend, gehostet auf Vercel.',
        },
        url: '/project-ateliertage.webp',
        width: '1200',
        height: '800',
        tech: ['TS', 'Tailwind', 'React', 'Vite', 'Motion'],
        link: {href: 'https://www.kunstundateliertage.de', label: {de: 'Zur Website', en: 'Visit website'}},
    },
    {
        id: 'rodaappi',
        name: {de: 'RodaAppi (in Arbeit)', en: 'RodaAppi (work in progress)'},
        desc: {
            en: 'Full stack web app for finding capoeira rodas and workshops by place and date. REST API with Spring Boot 4 and Java 25, MongoDB, GitHub login (OAuth2) and a React frontend. Over 40 tests, CI with GitHub Actions and SonarQube Cloud.',
            de: 'Full-Stack-Web-App, um Capoeira-Rodas und Workshops nach Ort und Datum zu finden. REST-API mit Spring Boot 4 und Java 25, MongoDB, GitHub-Login (OAuth2) und Frontend mit React. Über 40 Tests, CI mit GitHub Actions und SonarQube Cloud.',
        },
        url: '/project-rodaappi.webp',
        width: '1200',
        height: '800',
        tech: ['Java', 'Spring', 'MongoDB', 'TS', 'React', 'Vite'],
    },
]

// filter buttons: "All" plus every technology that at least one project uses
export const projectsButton = ['All', ...new Set(projectsData.flatMap((project) => project.tech))]

// Q & A: section hidden for now (texts kept)
export const SHOW_QUESTIONS = false

export const questions: {question: Localized; answer: Localized}[] = [
    {
        question: {en: 'Are you open to work?', de: 'Bist du offen für eine neue Stelle?'},
        answer: {
            en: 'Yes. I am looking for a position as a junior developer, ideally in web, app or game development. Roles that combine software development with my background in education interest me as well.',
            de: 'Ja. Ich suche eine Stelle als Junior Developer, am liebsten in der Web-, App- oder Spieleentwicklung. Spannend finde ich auch Stellen, die Softwareentwicklung mit meinem pädagogischen Hintergrund verbinden.',
        },
    },
    {
        question: {en: 'What is your experience level concerning web development?', de: 'Wie viel Erfahrung hast du in der Webentwicklung?'},
        answer: {
            en: 'I am still at the beginning stage, but I have been working on various projects since December 2025, expanding my knowledge and skills on a daily basis.',
            de: 'Ich stehe noch am Anfang, arbeite aber seit Dezember 2025 an verschiedenen Projekten und baue mein Wissen und Können täglich aus.',
        },
    },
    {
        question: {en: 'What is your experience level concerning game development?', de: 'Wie viel Erfahrung hast du in der Spieleentwicklung?'},
        answer: {
            en: 'I still have no professional experience making games, but after working on several personal game projects since late 2020, I would consider myself an intermediate practitioner. Knowledgeable but still learning and improving.',
            de: 'Beruflich habe ich noch keine Spiele entwickelt. Nach mehreren eigenen Spieleprojekten seit Ende 2020 würde ich mich aber als fortgeschritten einschätzen: mit solidem Wissen, aber immer noch am Lernen und Verbessern.',
        },
    },
    {
        question: {en: 'Do you use AI in your development process?', de: 'Nutzt du KI bei der Entwicklung?'},
        answer: {
            en: 'Yes, I do. What I use it most for is optimization, debugging and last but not least research and explanation. ' +
                'Using AI has helped me to break down complex themes and understand them more easily. It has facilitated my learning process and made my workflows more efficient.',
            de: 'Ja. Am meisten nutze ich sie zum Optimieren, zum Debuggen und nicht zuletzt zum Recherchieren und für Erklärungen. ' +
                'KI hilft mir, komplexe Themen aufzuschlüsseln und leichter zu verstehen. Das hat mein Lernen erleichtert und meine Arbeitsabläufe effizienter gemacht.',
        },
    },
]

import ArrowDropDownLineIcon from 'remixicon-react/ArrowDropDownLineIcon'
export const questionArrow = <ArrowDropDownLineIcon />

// Navbar
import CopyrightLineIcon from 'remixicon-react/CopyrightLineIcon'

export const copyRightIcon = <CopyrightLineIcon />

import Home5LineIcon from 'remixicon-react/Home5LineIcon'
import UserLineIcon from 'remixicon-react/UserLineIcon'
import BriefcaseLineIcon from 'remixicon-react/BriefcaseLineIcon'

import ProjectorLineIcon from 'remixicon-react/ProjectorLineIcon'
import ContactsBook2LineIcon from 'remixicon-react/ContactsBook2LineIcon'
import QuestionAnswerLineIcon from 'remixicon-react/QuestionAnswerLineIcon'

export const navbarData = [
    {
        id: 'home',
        name: {de: 'Home', en: 'Home'},
        icon: <Home5LineIcon />,
    },
    {
        id: 'about',
        name: {de: 'About', en: 'About'},
        icon: <UserLineIcon />,
    },
    {
        id: 'skills',
        name: {de: 'Skills', en: 'Skills'},
        icon: <BriefcaseLineIcon />,
    },
    {
        id: 'projects',
        name: {de: 'Projekte', en: 'Projects'},
        icon: <ProjectorLineIcon />,
    },
    {
        id: 'contact',
        name: {de: 'Kontakt', en: 'Contact'},
        icon: <ContactsBook2LineIcon />,
    },
    {
        id: 'questions',
        name: {de: 'Fragen', en: 'Questions'},
        icon: <QuestionAnswerLineIcon />,
    },
].filter((item) => SHOW_QUESTIONS || item.id !== 'questions')

// Toggle
import MoonFoggyFillIcon from 'remixicon-react/MoonFoggyFillIcon'
import SunFoggyFillIcon from 'remixicon-react/SunFoggyFillIcon'

export const sunIcon = <SunFoggyFillIcon />
export const moonIcon = <MoonFoggyFillIcon/>

