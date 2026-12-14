import Heading from "./sub/Heading.tsx";
import LegalLinks from "./sub/LegalLinks.tsx";
import {motion} from "framer-motion";
import {contactLinks} from "../assets";
import {useLanguage} from "../i18n/language.ts";
import {ui} from "../i18n/strings.ts";

export default function Contact() {
    const {t} = useLanguage();
    return (
        <div className={"min-h-screen flex flex-col items-center justify-center"}>
            <Heading text={t(ui.contactHeading)}/>
            <div className={"w-full h-full flex items-center justify-center"}>
                <motion.div
                    initial={{opacity: 0, y: 50}}
                    whileInView={{opacity: 1, y: 0}}
                    transition={{duration: 1, type: "spring", stiffness: 60}}
                    viewport={{once: false}}
                    className={"w-120 max-lg:w-100 max-sm:w-full flex flex-col gap-4 p-6 max-sm:p-3 border border-yellow-600 rounded-xl bg-amber-100 dark:bg-zinc-600 transition-colors duration-500"}
                >
                    <p className={"font-light text-gray-600 dark:text-white transition-colors duration-500"}>
                        {t(ui.contactIntro)}
                    </p>
                    {contactLinks.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            target={link.href.startsWith("http") ? "_blank" : undefined}
                            rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                            className={"group flex items-center gap-x-3 rounded-lg px-3 py-2 text-gray-600 dark:text-white hover:bg-red-600 hover:text-white transition-colors duration-200"}
                        >
                            <span className={"text-2xl text-yellow-600 group-hover:text-white transition-colors duration-200"}>{link.icon}</span>
                            <span className={"flex flex-col"}>
                                <span className={"text-xs uppercase tracking-wider opacity-70"}>{t(link.label)}</span>
                                <span className={"tracking-wide max-sm:tracking-normal max-sm:text-sm wrap-anywhere"}>{link.text}</span>
                            </span>
                        </a>
                    ))}
                </motion.div>
            </div>
            <LegalLinks/>
        </div>
    )
}
