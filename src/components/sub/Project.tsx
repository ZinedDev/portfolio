import {motion} from "framer-motion";
import {useState} from "react";
import type {ProjectData} from "../../assets";
import {useLanguage} from "../../i18n/language.ts";
import {ui} from "../../i18n/strings.ts";

interface ProjectProps {
    data: ProjectData;
    index: number;
}

export default function Project({data, index}: ProjectProps) {

    const {t} = useLanguage();
    const [show, setShow] = useState(false);

    return (
        <motion.div
            initial={{opacity: 0, y: index % 2 ? 100 : -100}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: false}}
            transition={{duration: 1, type: "spring", stiffness: 100, delay: index * 0.1}}
            onClick={() => setShow((show) => !show)}
            onKeyDown={(e) => {
                if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) {
                    e.preventDefault();
                    setShow((show) => !show);
                }
            }}
            role="button"
            tabIndex={0}
            aria-expanded={show}
            aria-label={`${t(data.name)}: ${t(ui.showDetails)}`}
            className={"relative w-87.5 max-sm:w-full h-max cursor-pointer"}>
            <img
                src={data.url}
                alt={`${t(ui.screenshotOf)} ${t(data.name)}`}
                loading="lazy"
                width={data.width}
                height={data.height}
                className={"rounded-lg opacity-80 border border-yellow-600"}
            />
            <motion.div
                initial={{opacity: 0}}
                animate={{opacity: show ? 1 : 0}}
                className={`absolute top-0 w-full h-full flex flex-col items-center justify-center gap-y-2 bg-amber-100 dark:bg-zinc-600 p-5 rounded-lg border border-yellow-600 transition-colors duration-500 ${show ? "" : "pointer-events-none"}`}>
                <h2 className={"text-lg font-bold tracking-wide text-center text-gray-600 dark:text-white transition-colors duration-500"}>
                    {t(data.name)}
                </h2>
                <p className={"text-sm text-center text-gray-600 dark:text-white transition-colors duration-500"}>
                    {t(data.desc)}
                </p>
                {data.link && (
                    <a
                        href={data.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        tabIndex={show ? 0 : -1}
                        onClick={(e) => e.stopPropagation()}
                        className={"mt-1 rounded-full px-3 py-1 text-sm font-light text-white bg-red-600 hover:bg-red-500 transition-colors duration-200"}
                    >
                        {t(data.link.label)} ↗
                    </a>
                )}
            </motion.div>
        </motion.div>
    )
}
