import {heroIcons} from "../assets";
import {motion} from "framer-motion";
import type {Variants} from "framer-motion";
import {useState} from "react";
import {useLanguage} from "../i18n/language.ts";
import {ui} from "../i18n/strings.ts";


export default function Hero() {

    const {t} = useLanguage();
    const [buttonHover, setButtonHover] = useState(false);

    const variants: Variants = {
        visible: (i: number) => ({
            opacity: 1,
            x: 0,
            transition: {
                duration: 0.4,
                delay: (i + 1) * 0.2,
                type: "spring",
                stiffness: 100,
            },
        }),
        hidden: {
            opacity: 0,
            x:(window.innerWidth < 640 ? -50 : -100),
        },
    }

    return (
        <div className={"min-h-screen flex flex-col items-center justify-center"}>
            <div>
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    variants={{hidden: {opacity: 0, y: -100}, visible: {opacity: 1, y: 0}}}
                    transition={{duration: 0.4, delay: 0.2, type: "spring", stiffness: 100}}
                    viewport={{once: false}}
                    className={"flex flex-col items-center justify-center gap-y-3 font-light"}>
                    <div className={"relative flex items-center justify-center"}>
                        <motion.span
                            aria-hidden="true"
                            className={"absolute text-3xl font-semibold text-red-500 pointer-events-none"}
                            initial={{scale: 0}}
                            animate={{
                                opacity: buttonHover ? 0 : 1,
                                scale: buttonHover ? 6 : 0,
                                y: buttonHover ? -40 : 0
                            }}
                            transition={{opacity: {delay: 0.4}}}
                        >
                            Hi
                        </motion.span>
                        <h1 className={"text-center text-5xl max-sm:text-3xl font-semibold tracking-wider text-gray-700 dark:text-white transition-colors duration-500"}>
                            Deniz Waßmuth
                        </h1>
                    </div>
                    <p className={"text-center text-xl max-sm:text-base tracking-wide text-gray-600 dark:text-gray-300 normal-case transition-colors duration-500"}>
                        {t(ui.heroRole)}
                    </p>
                    <p className={"text-center text-sm tracking-wide text-gray-500 dark:text-gray-400 normal-case transition-colors duration-500"}>
                        {t(ui.heroLocation)}
                    </p>
                </motion.div>
                <div className={'mt-8 flex items-center justify-center gap-x-10 text-3xl text-yellow-600'}>
                    {heroIcons.map((icon, i) => (
                        <motion.a
                            href={icon.id}
                            aria-label={t(icon.label)}
                            key={icon.id}
                            target={icon.id.startsWith("http") || icon.id.startsWith("www") ? "_blank" : "_self"}
                            rel={icon.id.startsWith("http") || icon.id.startsWith("www") ? "noreferrer" : ""}
                            custom={i}
                            initial="hidden"
                            whileInView="visible"
                            variants={variants}
                            whileHover={{scale: 1.25}}
                            viewport = {{once: false}}
                            className={"rounded-lg hover:bg-red-600 hover:text-white transition-colors duration-200"}
                        >
                            {icon.icon}
                        </motion.a>
                    ))}
                </div>
                <motion.a
                    href="#contact"
                    initial = {{opacity: 0, x: window.innerWidth > 768 ? 200 : 50}}
                    whileInView = {{opacity: 1, x: 0}}
                    transition={{duration: .4, delay: 0.2, type: "spring", stiffness: 100}}
                    viewport = {{once: false}}
                    className={
                        "mx-auto mt-6 block w-max px-2 py-1 rounded-lg font-light tracking-wider text-white bg-red-600 hover:bg-red-500 transition-colors duration-200  "
                    }
                    onMouseEnter={() => setButtonHover(true)}
                    onMouseLeave={() => setButtonHover(false)}
                >
                    {t(ui.talkToMe)}
                </motion.a>
            </div>
        </div>
    )
}