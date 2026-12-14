import Heading from "./sub/Heading.tsx";
import LegalLinks from "./sub/LegalLinks.tsx";
import Question from "./sub/Question.tsx";
import {questions} from "../assets";
import {useLanguage} from "../i18n/language.ts";
import {ui} from "../i18n/strings.ts";

export default function Questions() {
    const {t} = useLanguage();
    return (
        <div className={"min-h-screen flex flex-col items-center justify-center"}>
            <Heading text={t(ui.questionsHeading)}/>
            <div>
                <ul className={"flex flex-col gap-y-2"}>
                    {questions.map((question, i) => (
                        <Question key={i} data={{question: t(question.question), answer: t(question.answer)}} index={i}/>
                    ))}
                </ul>
            </div>
            <LegalLinks/>
        </div>
    )
}