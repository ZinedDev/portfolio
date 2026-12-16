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
                'Since then I have been learning C++ and Unreal Engine through working on personal projects. At this stage I feel comfortable programming and implementing gameplay mechanics as well as creating VFXs with Niagara. ' +
                'Currently I am expanding my knowledge on profiling and performance optimization. There is a small game in the works, and I am excited to share it with you soon!',
            de: 'Ende 2020 habe ich angefangen, mir nebenberuflich das Programmieren beizubringen, mit Fokus auf Spieleentwicklung. ' +
                'Seitdem lerne ich C++ und die Unreal Engine anhand eigener Projekte. Inzwischen programmiere ich sicher Gameplay-Mechaniken und erstelle visuelle Effekte mit Niagara. ' +
                'Aktuell vertiefe ich mein Wissen in Profiling und Performance-Optimierung. Ein kleines Spiel ist in Arbeit, und ich freue mich darauf, es bald zu zeigen!',
        },
    },
    {
        title: {de: 'Webentwicklung', en: 'Web Dev'},
        icon: <WindowLineIcon />,
        text: {
            en: 'From 2025 - 2026 I participated in a 4 month intensive bootcamp at neueFische GmbH, receiving a certificate in Full Stack Java Development. ' +
                'What started as a side quest to delve deeper into Software Development has come to be a motivating main focus. Creating this website was a lot of fun and is a testament to my dedication to grow as a developer. ' +
                'I am currently working on several other personal projects, which will soon be presented on this website.',
            de: 'Von 2025 bis 2026 habe ich ein viermonatiges Intensiv-Bootcamp bei der neueFische GmbH besucht und mit einem Zertifikat in Full Stack Java Development abgeschlossen. ' +
                'Was als Nebenprojekt begann, um tiefer in die Softwareentwicklung einzusteigen, ist zu meinem Hauptfokus geworden. Diese Website zu bauen hat viel Spaß gemacht und zeigt, wie ernst es mir damit ist, mich als Entwickler weiterzuentwickeln. ' +
                'Zurzeit arbeite ich an weiteren eigenen Projekten, die bald hier zu sehen sein werden.',
        },
    },
    {
        title: {de: 'Sonderpädagogik', en: 'Special Education'},
        icon: <ClipboardLineIcon />,
        text: {
            en: 'I received my Masters degree in Special Education from the University of Hamburg in 2019. ' +
                'My studies focused on children with difficulties in learning and social development. ' +
                'From 2007 till 2023 I worked in various types of social work related professional fields: Assisting bodily and/or mentally disabled people, ' +
                'teaching, educating and coaching of pre-schoolers to 10 graders, inside and outside the school system, providing support and consultation in protectories etc.',
            de: '2019 habe ich meinen Master in Sonderpädagogik an der Universität Hamburg abgeschlossen. ' +
                'Mein Schwerpunkt lag auf Kindern mit Schwierigkeiten im Lernen und in der sozialen Entwicklung. ' +
                'Von 2007 bis 2023 habe ich in verschiedenen sozialen und pädagogischen Berufsfeldern gearbeitet: als Assistenz für Menschen mit körperlichen und/oder geistigen Behinderungen, ' +
                'beim Unterrichten, Erziehen und Coachen von Kindern vom Vorschulalter bis zur 10. Klasse, innerhalb und außerhalb der Schule, sowie in der Unterstützung und Beratung in Einrichtungen der Jugendhilfe.',
        },
    },
    {
        title: {de: 'Trainer', en: 'Trainer'},
        icon: <RunLineIcon />,
        text: {
            en: 'In addition and parallel to my studies in Special needs education, I studied Sports at the University of Hamburg. ' +
                'Since 2007 I have continuously been practicing Capoeira and engage in various activities surrounding fitness and rehabilitation. ' +
                'I started giving Capoeira lessons as well as other movement related classes around 2010 and still do so today. ' +
                'My experience in teaching and coaching is based on working with children and adults of all ages.',
            de: 'Parallel zu meinem Studium der Sonderpädagogik habe ich an der Universität Hamburg Sport studiert. ' +
                'Seit 2007 trainiere ich durchgehend Capoeira und beschäftige mich mit Fitness und Rehabilitation. ' +
                'Um 2010 habe ich angefangen, Capoeira und andere Bewegungskurse zu geben, und mache das bis heute. ' +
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

// CV download in the About section: hidden for now, file and button code are kept
export const SHOW_CV_DOWNLOAD = false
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
    {name: 'OpenAI', icon: skillIcon('openai')},
    {name: 'Github', icon: skillIcon('github')},
    {name: 'Copilot Github', icon: skillIcon('copilotgithub')},
    {name: 'Sonar Qube', icon: skillIcon('sonarqube')},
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
            en: 'This website. Built with React and TypeScript, animated with Motion and styled with Tailwind CSS.',
            de: 'Diese Website. Gebaut mit React und TypeScript, animiert mit Motion und gestaltet mit Tailwind CSS.',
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
            en: 'Information website for an art festival in Hamburg-Wilhelmsburg: program, artists and venues, filterable by neighborhood and location. Static site without a backend, hosted on Vercel.',
            de: 'Informationsseite für ein Kunstfestival in Hamburg-Wilhelmsburg: Programm, Künstlerinnen und Künstler und Orte, filterbar nach Stadtteil und Ort. Statische Seite ohne Backend, gehostet auf Vercel.',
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
            en: 'Full stack web app for finding capoeira rodas and workshops by place and date. Spring Boot REST API with MongoDB and Google login, React frontend.',
            de: 'Full-Stack-Web-App, um Capoeira-Rodas und Workshops nach Ort und Datum zu finden. REST-API mit Spring Boot, MongoDB und Google-Login, Frontend mit React.',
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

