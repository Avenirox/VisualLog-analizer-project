import { useEffect, useState, type Dispatch, type SetStateAction } from "react"
import { useLanguage } from "../../../locales/TranslationContext"
import { Trash, X } from "lucide-react"
import { FileFormater, translateUserRegex } from "../../../utils/AnalyzeMain/functions"
import type { textElType } from "../AnalyzeMain"
import { useToast } from "../../Others/Toast"

interface RegexProps {
    rightMenuState: string | null,
    setRigthMenuState: Dispatch<SetStateAction<"filter" | "select" | "quick" | "operators" | "inspector" | "regex" | 'incident' | 'export' | null>>,
    fullRawText: string | null,
    setFileText: Dispatch<SetStateAction<string>>,
    textEL: textElType[],
    setTextEL: Dispatch<SetStateAction<textElType[]>>,
    globalAnalyzeSettings: any
}

export function Regex({ rightMenuState, setRigthMenuState, fullRawText, setFileText, textEL, setTextEL, globalAnalyzeSettings }: RegexProps) {
    const { t } = useLanguage()//lang
    const {showToast} = useToast()
    const [translatedFileString, setTranslatedFileString] = useState<string | null>(null)
    const [isTranslatedError, setIsTranslatedError] = useState<boolean>(false)

    const regexTranslations = 'ana.rightSideMenu.regex'
    return (
        <div
            className={`${rightMenuState === 'regex' ? 'animate-fadeIn block' : 'opacity-0 hidden'}`}
        >
            <div className="text-white">
                <button
                    className="absolute top-0 right-0 p-2 cursor-pointer"
                    onClick={() => setRigthMenuState(null)}
                >
                    <X color="red" size={40} />
                </button>
                <h2 className="text-xl text-vl-primary font-sans p-5 text-center">{t(`${regexTranslations}.header`)}</h2>
                <div className="flex flex-col items-center gap-4 mt-8">
                    <form 
                        className="flex flex-col items-center gap-5" 
                        onSubmit={(e) => {
                        e.preventDefault();//prevent refreshing

                        //gets a element <textarea> with it value
                        const formData = new FormData(e.currentTarget);
                        const value = String(formData.get('userRegexInput'));

                        //function
                        const translateUserRegexEl =  translateUserRegex({
                            userRegex: value,
                            fileRawText: fullRawText ? fullRawText : '',
                            textEL: textEL,
                            showToast: showToast,
                            t: t
                        });
                        //updating file text with filtered in regex
                        setTextEL(translateUserRegexEl)
                        setTranslatedFileString(translateUserRegexEl.map(el => el.content).join('\n'))
                        }}
                    >
                        <div className="flex flex-col gap-3">
                            <h2 className="text-center text-vl-primary">{t(`${regexTranslations}.enter`)}</h2>
                            <textarea
                                className="bg-vl-primary/30 p-2 rounded-3xl text-white"
                                name="userRegexInput"
                            />
                        </div>
                        <div className="flex items-center gap-4">
                            <button
                                className="text-black bg-vl-primary p-2 font-bold rounded-lg cursor-pointer hover:shadow-[0_0_8px_2px_var(--color-vl-primary)] transition-shadow duration-300"
                                type="submit">
                                {t(`${regexTranslations}.filter`)}
                            </button>
                            <button
                                onClick={() => {
                                    setTranslatedFileString(null)

                                    const formated = FileFormater({ rawText: fullRawText ? fullRawText : '', settings: globalAnalyzeSettings}).split(/\r?\n/)
                                    const linesWithNumber = formated.map((el, index) => ({
                                        lineNumber: index + 1,
                                        content: el
                                    }))
                                    showToast(t(`${regexTranslations}.toast.clear`), t(`${regexTranslations}.toast.clearCon`), 'success', Trash)
                                    setTextEL(linesWithNumber)
                                }}
                                className="text-black bg-red-600/70 p-2 font-bold rounded-lg cursor-pointer transition-shadow duration-300"
                                type="button">
                                {t(`${regexTranslations}.clear`)}
                            </button>
                        </div>
                        {isTranslatedError && (
                            <p className="text-center text-red-600 font-bold">{t(`${regexTranslations}.err`)}</p>
                        )}
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Regex