export default function LegalLinks() {
    return (
        <nav aria-label="Legal" className={"mt-16 flex gap-x-6 text-xs tracking-wide text-gray-500 dark:text-gray-400 transition-colors duration-500"}>
            <a href="/impressum.html" className={"hover:text-red-600 dark:hover:text-red-400"}>Impressum</a>
            <a href="/datenschutz.html" className={"hover:text-red-600 dark:hover:text-red-400"}>Datenschutz</a>
        </nav>
    )
}
