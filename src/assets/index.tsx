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
        label: 'E-Mail',
    },
    {
        id: 'https://github.com/zineddev',
        icon: <GithubLineIcon />,
        label: 'Github',
    },
    {
        id: 'https://linkedin.com/in/denizwassmuth',
        icon: <LinkedinLineIcon />,
        label: 'Linkedin',
    },
]

// Contact
import MailLineIcon from 'remixicon-react/MailLineIcon'

export const contactLinks = [
    {
        label: 'E-Mail',
        text: 'deniz.wassmuth@gmail.com',
        href: 'mailto:deniz.wassmuth@gmail.com',
        icon: <MailLineIcon />,
    },
    {
        label: 'LinkedIn',
        text: 'linkedin.com/in/denizwassmuth',
        href: 'https://linkedin.com/in/denizwassmuth',
        icon: <LinkedinLineIcon />,
    },
    {
        label: 'GitHub',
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

export const professions = [
    {
        title: 'Game Dev',
        icon: <GamepadLineIcon />,
        text: 'In 2023 I decided to pick a new hobby: making games. ' +
                'Since then I have been learning C++ and Unreal Engine through working on personal projects. At this stage I feel comfortable programming and implementing gameplay mechanics as well as creating VFXs with Niagara. ' +
                'Currently I am expanding my knowledge on profiling and performance optimization. There is a small game in the works, and I am excited to share it with you soon! '
    },
    {
        title: 'Web Dev',
        icon: <WindowLineIcon />,
        text: 'From 2025 - 2026 I participated in a 4 month intensive bootcamp at neueFische Gmbh, receiving a certificate in Full Stack Java Development. ' +
                'What started as a side quest to delve deeper into Software Development has come to be a motivating main focus. Creating this website was a lot of fun and is a testament to my dedication to grow as a developer. ' +
                'I am currently working on several other personal projects, which will soon be presented on this website. '
    },
    {
        title: 'Special Education',
        icon: <ClipboardLineIcon />,
        text: 'I received my Masters degree in Special Education from the University of Hamburg in 2019. ' +
                'My studies focused on children with difficulties in learning and social development. ' +
                'From 2007 till 2023 I worked in various types of social work related professional fields: Assisting bodily and/or mentally disabled people, ' +
                'teaching, educating and coaching of pre-schoolers to 10 graders, inside and outside the school system, providing support and consultation in protectories etc. '
    },
    {
        title: 'Trainer',
        icon: <RunLineIcon />,
        text: 'In addition and parallel to my studies in Special needs education, I studied Sports at the University of Hamburg. ' +
                'Since 2007 I have continuously been practicing Capoeira and engage in various activities surrounding fitness and rehabilitation. ' +
                'I started giving Capoeira lessons as well as other movement related classes around 2010 and still do so today. ' +
                'My experience in teaching and coaching is based on working with children and adults of all ages. '
    },
]

import DownloadLineIcon from 'remixicon-react/DownloadLineIcon'
import ArrowLeftSFillIcon from 'remixicon-react/ArrowLeftSFillIcon'

export const downloadIcon = <DownloadLineIcon />
export const arrowLeftIcon = <ArrowLeftSFillIcon />

export const aboutText =
    "Well, hello there!? \n" +
    "I am Deniz... thank you for visiting! \n\n" +
    "Hover over or tap the icons at the bottom to check out my experiences, skills and interests and learn what I am about. \n"+
    "You can also download a tech stack focused version of my resume by clicking the red button below."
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
    name: string;
    desc: string;
    url: string;
    width: string;
    height: string;
    tech: string[];
    // optional external link, opened in a new tab
    link?: {href: string; label: string};
}

export const projectsData: ProjectData[] = [
    {
        name: 'Portfolio',
        desc: 'This website. Built with React and TypeScript, animated with Motion and styled with Tailwind CSS.',
        url: '/project-portfolio.webp',
        width: '1200',
        height: '800',
        tech: ['TS', 'Tailwind', 'React', 'Vite', 'Motion'],
        link: {href: 'https://github.com/ZinedDev/portfolio', label: 'Code on GitHub'},
    },
    {
        name: 'Elbinsel Kunst- und Ateliertage',
        desc: 'Information website for an art festival in Hamburg-Wilhelmsburg: program, artists and venues, filterable by neighborhood and location. Static site without a backend, hosted on Vercel.',
        url: '/project-ateliertage.webp',
        width: '1200',
        height: '800',
        tech: ['TS', 'Tailwind', 'React', 'Vite', 'Motion'],
        link: {href: 'https://www.kunstundateliertage.de', label: 'Visit website'},
    },
    {
        name: 'RodaAppi (work in progress)',
        desc: 'Full stack web app for finding capoeira rodas and workshops by place and date. Spring Boot REST API with MongoDB and Google login, React frontend.',
        url: '/project-rodaappi.webp',
        width: '1200',
        height: '800',
        tech: ['Java', 'Spring', 'MongoDB', 'TS', 'React', 'Vite'],
    },
]

// filter buttons: "All" plus every technology that at least one project uses
export const projectsButton = ['All', ...new Set(projectsData.flatMap((project) => project.tech))]

// Q & A
export const questions = [
    {
        question: 'Are you open to work?',
        answer:
            'Yes. I am looking for a position as a junior developer, ideally in web, app or game development. Roles that combine software development with my background in education interest me as well.',
    },
    {
        question: 'What is your experience level concerning web development?',
        answer:
            'I am still at the beginning stage, but I have been working on various projects since December 2025, expanding my knowledge and skills on a daily basis.',
    },
    {
        question: 'What is your experience level concerning game development? ',
        answer:
            'I still have no professional experience making games, but after working on several personal game projects since 2022, I would consider myself an intermediate practitioner. Knowledgeable but still learning and improving.',
    },
    {
        question: 'Do you use AI in your development process? ',
        answer:
        'Yes, I do. What I use it most for is optimization, debugging and last but not least research and explanation. ' +
            'Using AI has helped me to break down complex themes and understand them more easily. It has facilitated my learning process and made my workflows more efficient.',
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
        name: 'Home',
        icon: <Home5LineIcon />,
    },
    {
        id: 'about',
        name: 'About',
        icon: <UserLineIcon />,
    },
    {
        id: 'skills',
        name: 'Skills',
        icon: <BriefcaseLineIcon />,
    },
    {
        id: 'projects',
        name: 'Projects',
        icon: <ProjectorLineIcon />,
    },
    {
        id: 'contact',
        name: 'Contact',
        icon: <ContactsBook2LineIcon />,
    },
    {
        id: 'questions',
        name: 'Questions',
        icon: <QuestionAnswerLineIcon />,
    },
]

// Toggle
import MoonFoggyFillIcon from 'remixicon-react/MoonFoggyFillIcon'
import SunFoggyFillIcon from 'remixicon-react/SunFoggyFillIcon'

export const sunIcon = <SunFoggyFillIcon />
export const moonIcon = <MoonFoggyFillIcon/>

