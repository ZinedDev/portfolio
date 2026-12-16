import Heading from "./sub/Heading.tsx";
const AboutImage = "/about-1.webp";
import {aboutText, downloadIcon, arrowLeftIcon, professions, SHOW_CV_DOWNLOAD, CV_FILE} from "../assets";
import {motion} from "framer-motion";
import {useState} from "react";
import Profession from "./sub/Profession.tsx";
import {useLanguage} from "../i18n/language.ts";
import {ui} from "../i18n/strings.ts";

export default function About() {

    // index of the profession whose text is shown; null shows the intro text
    const {t} = useLanguage();
    const [active, setActive] = useState<number | null>(null);
    const texts = [aboutText, ...professions.map((profession) => profession.text)].map(t);

    return (
        <div className={"min-h-screen flex flex-col items-center justify-center"}>
            <Heading text={t(ui.aboutHeading)}/>
            <div className={"w-full flex flex-row items-center justify-between gap-x-10"}>
                <motion.img
                    initial={{opacity: 0}}
                    whileInView={{opacity: 1}}
                    transition={{duration: .6, delay: .1}}
                    viewport={{once: false}}
                    src={AboutImage}
                    alt=""
                    loading="lazy"
                    width={400}
                    height={400}
                    className={"relative w-100 max-lg:w-50 max-md:w-25 max-sm:w-12.5 max-xs:w-7.5 max-sm:hidden"}
                />
                <motion.div
                    initial={{opacity: 0, scale: 0.5}}
                    whileInView={{opacity: 1, scale: 1}}
                    transition={{delay: 0.1, type: "spring", stiffness: window.innerWidth > 768 ? 60 : 30}}
                    viewport={{once: false}}
                    className={"relative content-center place-content-evenly min-h-60 max-sm:min-h-80 flex flex-col w-full max-w-200 p-5 xl:right-15 text-justify border border-yellow-600 rounded-xl bg-amber-100 dark:bg-zinc-600 transition-colors duration-500"}
                >
                    {/* All texts share one grid cell, so the box is always as tall as the longest
                        text. Its height no longer changes on hover, which used to move the icons
                        below under the mouse and made the text flicker. */}
                    <div className={"grid"}>
                        {texts.map((entry, i) => {
                            const shown = i === (active === null ? 0 : active + 1);
                            return (
                                <motion.p
                                    key={i}
                                    aria-hidden={!shown}
                                    initial={false}
                                    animate={shown ? {opacity: 1, x: 0} : {opacity: 0, x: 20}}
                                    transition={shown ? {duration: 0.4, delay: 0.15} : {duration: 0.2}}
                                    className={"[grid-area:1/1] text-left font-light text-[18px] max-sm:text-[14px] tracking-normal whitespace-pre-line first-letter:pl-2 text-gray-600 dark:text-white transition-colors duration-500 " +
                                        (shown ? "" : "pointer-events-none select-none")}
                                >
                                    {entry}
                                </motion.p>
                            );
                        })}
                    </div>
                </motion.div>
            </div>
            {SHOW_CV_DOWNLOAD && (
                <>
                    <motion.a
                        href={CV_FILE}
                        download={""}
                        initial="hidden"
                        whileInView="visible"
                        variants={{
                            hidden: {opacity: 0, y: 100, scale: .5},
                            visible: {opacity: 1, y: 0, scale: 1, transition: {duration: .4, delay: 0.2}}
                        }}
                        viewport={{once: false}}
                        className={"w-max mt-5 max-sm:mt-2 mr-22 max-sm:mr-0 flex items-center gap-x-2 rounded-full px-3 py-2 " +
                            "bg-red-600 hover:bg-red-500 font-light text-white transition-colors duration-200"
                        }
                    >
                        <span>{t(ui.download)}</span>
                        <span className={"text-xl"}>{downloadIcon}</span>
                    </motion.a>
                    <span
                        className={"relative bottom-18 right-11 -rotate-90 scale-[2.5] text-yellow-600 dark:text-zinc-600 transition-colors duration-500 max-sm:hidden"}
                    >
                        {arrowLeftIcon}
                    </span>
                </>
            )}
            <div
                onPointerLeave={(e) => e.pointerType === "mouse" && setActive(null)}
                className={"mt-20 max-xs:mt-1 max-sm:mt-2 p-10 w-full flex flex-wrap max-sm:flex-col items-center max-sm:items-start justify-between gap-y-2"}>
                {professions.map((profession, i) => (
                    <motion.div
                        key={i}
                        // hover only for real mice; touch screens toggle the text by tapping
                        onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                        onClick={(e) => e.nativeEvent instanceof PointerEvent && e.nativeEvent.pointerType === "mouse"
                            ? setActive(i)
                            : setActive((current) => current === i ? null : i)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                setActive((current) => current === i ? null : i);
                            }
                        }}
                        role="button"
                        tabIndex={0}
                        aria-pressed={active === i}
                        custom={i}
                        initial="hidden"
                        whileInView="visible"
                        variants={{
                            hidden: {
                                opacity: 0,
                                x: i % 2 ? (window.innerWidth < 640 ? -25 : -50) : (window.innerWidth < 640 ? 25 : 50),
                                y: i % 2 ? (window.innerWidth < 640 ? -25 : -50) : (window.innerWidth < 640 ? 25 : 50),
                                scale: 0
                            },
                            visible: {
                                opacity: 1,
                                x: 0,
                                y: 0,
                                scale: 1,
                                transition: {duration: .4, delay: (i + 1) * 0.2}
                            }
                        }}
                        viewport={{once: false, margin: "20px"}}
                        whileHover={{scale: 1.1, transition: {duration: .2}}}
                        // padding enlarges the hover area around icon and title
                        className={"cursor-pointer px-4 py-3 -mx-4 -my-3"}
                    >
                        <Profession
                            title={t(profession.title)}
                        >
                            {profession.icon}
                        </Profession>
                    </motion.div>
                ))}
            </div>
        </div>
    )
}