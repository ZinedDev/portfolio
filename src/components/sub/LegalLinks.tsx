import {useLanguage} from "../../i18n/language.ts";
import {ui} from "../../i18n/strings.ts";

export default function LegalLinks() {
    const {t} = useLanguage();
    return (
        <nav aria-label={t(ui.legalNav)} className={"mt-16 flex gap-x-6 text-xs tracking-wide text-gray-500 dark:text-gray-400 transition-colors duration-500"}>
            <a href={t(ui.imprintHref)} className={"hover:text-red-600 dark:hover:text-red-400"}>{t(ui.imprint)}</a>
            <a href={t(ui.privacyHref)} className={"hover:text-red-600 dark:hover:text-red-400"}>{t(ui.privacy)}</a>
        </nav>
    )
}
