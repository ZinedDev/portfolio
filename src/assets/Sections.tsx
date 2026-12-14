/* eslint-disable react-refresh/only-export-components -- data module, fast refresh is irrelevant here */
import { lazy } from "react";
import {SHOW_QUESTIONS} from "./index.tsx";

const Hero = lazy(() => import("../components/Hero.tsx"));
const About = lazy(() => import("../components/About.tsx"));
const Contact = lazy(() => import("../components/Contact.tsx"));
const Skills = lazy(() => import("../components/Skills.tsx"));
const Questions = lazy(() => import("../components/Questions.tsx"));
const Projects = lazy(() => import("../components/Projects.tsx"));

export const sections = [
    {
        id: "home",
        component: <Hero/>
    },
    {
        id: "about",
        component: <About/>
    },
    {
        id: "skills",
        component: <Skills/>
    },
    {
        id: "projects",
        component: <Projects />
    },
    {
        id: "contact",
        component: <Contact/>
    },
    // Q&A section: hidden for now, see SHOW_QUESTIONS in assets/index.tsx
    ...(SHOW_QUESTIONS ? [{
        id: "questions",
        component: <Questions/>
    }] : []),
];