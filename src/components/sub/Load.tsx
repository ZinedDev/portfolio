import {motion} from "framer-motion";

export default function Load() {
    return (
        <motion.div
            initial={{top: 0, opacity: 1}}
            animate={{top: "-100%", opacity: 0}}
            transition={{duration: .5}}
            className={"w-full h-full fixed left-0 top-0 flex items-center justify-center bg-linear-to-t from-amber-100 to-amber-200 z-50 pointer-events-none"}>
        </motion.div>
    )
}
