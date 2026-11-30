import { useEffect, useState, type Dispatch, type SetStateAction } from "react"
import { Check, ChevronDownIcon, ChevronUpIcon, Clipboard, Network, Plus, Trash, X } from "lucide-react"
import { useLanguage } from "../../../locales/TranslationContext"
import { handleDeleteLineByIndex, handleFetchToServerEndpoint, handleSelectLineByIndexSubmit, handleSelectManyLinesByIndexes } from "../../../utils/AnalyzeMain/handlers"
import Markdown from "react-markdown"
import rehypeRaw from "rehype-raw"
import remarkGfm from "remark-gfm"
import { analizeWithGoogleAI } from "../../../utils/AnalyzeMain/functions"
import type { textElType } from "../AnalyzeMain"
import { useToast } from "../../Others/Toast"

interface InspectorProps {
    rightMenuState: string | null,
    setRigthMenuState: Dispatch<SetStateAction<"filter" | "select" | "quick" | "operators" | "inspector" | 'regex' | 'incident' | 'export' | null>>,
    fileSplitedFormatedText: string[],
    userSelectedToInspectLines: number[],
    setUserSelectedToInspectLines: Dispatch<SetStateAction<number[]>>,
    textEL: textElType[],
}

function Inspector({ rightMenuState, textEL, setRigthMenuState, fileSplitedFormatedText, userSelectedToInspectLines, setUserSelectedToInspectLines }: InspectorProps) {
    const {t, language} = useLanguage()//language
    const {showToast} = useToast()

    const [selectInputSelected, setSelectInputSelected] = useState<'index' | 'many' | null>(null)
    const [answerAI, setAnswerAI] = useState<string>('')
    const [answerAIMenu, setAnswerAIMenu] = useState<boolean>(false)

    const inspectTranslations = 'ana.rightSideMenu.inspector'

    const sliceHTMLtext = (htmlRawString: string, maxLength: number) => {
        if (typeof window === 'undefined') return ''; //proctects for e.g. next.js

        const parser = new DOMParser();
        const doc = parser.parseFromString(htmlRawString, 'text/html');

        const pureText = doc.body.textContent ?? '';

        return pureText.length < maxLength
        ? pureText
        : pureText.slice(0, 10) + '...'
    }

    const formatMarkdown = (rawText: string) => {
        if (!rawText) return

        return rawText
        //removes numbers and whitespaces
        .split('\n')
        .map(line => line.trim())
        .join('\n')
        //making spaces with whitespaces
        .replace(/\n(###|\*\*)/g, '\n\n$1')
        .replace(/\|\n([^\s|])/g, '|\n\n$1')
    }
    return (
        <>
            <div className={`${rightMenuState === 'inspector' ? 'animate-fadeIn block' : 'opacity-0 hidden'}`}>
                <div>
                    <button
                        className="absolute top-0 right-0 p-2 cursor-pointer"
                        onClick={() => setRigthMenuState(null)}
                    >
                        <X color="red" size={40} />
                    </button>
                    <h2 className="text-xl text-vl-primary font-sans p-5 text-center">{t(`${inspectTranslations}.header`)}</h2>
                </div>
                <div className="flex flex-col items-center gap-4 mt-8">
                    <form onSubmit={(e) => {
                        handleSelectLineByIndexSubmit({ 
                            e: e, 
                            tableElement: userSelectedToInspectLines, 
                            tableSetElement: setUserSelectedToInspectLines, 
                            textEL: textEL, 
                            lineNumberForUpdate: null,
                            showToast: showToast,
                            t: t
                        })
                        }}>
                        <button 
                            type="button"
                            className="text-vl-primary text-lg font-mono mb-5 cursor-pointer flex items-center gap-1" 
                            onClick={() => {
                                //setting off
                                if (selectInputSelected === 'index') {
                                    setSelectInputSelected(null)
                                }
                                //else turn on
                                else {
                                    setSelectInputSelected('index')
                                }
                            }}>
                            {t(`${inspectTranslations}.selectLinesHeader`)}{selectInputSelected === 'index' ? <ChevronDownIcon/> : <ChevronUpIcon/> }
                        </button>
                        <div className={`flex flex-col items-center gap-5 ${selectInputSelected === 'index' ? 'block' : 'hidden'}`}>
                            <p className="text-vl-primary">{t(`${inspectTranslations}.buttons.label`)}</p>
                            <input
                                placeholder={t(`${inspectTranslations}.buttons.placeholder`)}
                                className="bg-vl-primary/30 p-2 rounded-3xl text-white"
                                name="indexInput"
                            />
                            <button
                                className="text-black bg-vl-primary p-2 font-bold rounded-lg cursor-pointer hover:shadow-[0_0_8px_2px_var(--color-vl-primary)] transition-shadow duration-300">
                                {t(`${inspectTranslations}.buttons.submit`)}
                            </button>
                            <span className="block w-full h-[2px] bg-vl-primary"></span>
                        </div>
                    </form>
                    <form onSubmit={(e) => { 
                        handleSelectManyLinesByIndexes({
                            e: e,
                            tableSetElement: setUserSelectedToInspectLines,
                            fileLines: fileSplitedFormatedText,
                            showToast: showToast,
                            t: t
                        })
                            }}>
                        <button 
                            type="button"
                            className="text-vl-primary text-lg font-mono text-center cursor-pointer mb-3 flex items-center gap-1"
                            onClick={() => {
                                //turning off
                                if (selectInputSelected === 'many') {
                                    setSelectInputSelected(null)
                                }
                                //else on
                                else {
                                    setSelectInputSelected('many')
                                }
                            }}>
                            {t(`${inspectTranslations}.selectManyHeader`)}{selectInputSelected === 'many' ? <ChevronDownIcon/> : <ChevronUpIcon/>}
                        </button>
                        <div className={`flex flex-col items-center gap-8 ${selectInputSelected === 'many' ? 'block' : 'hidden'}`}>
                            <div className="flex flex-col items-center">
                                <p className="font-mono text-vl-secondary text-lg">{t(`${inspectTranslations}.buttons.label2`)}</p>
                                <input 
                                    placeholder={t(`${inspectTranslations}.buttons.placeholder`)}
                                    className="bg-vl-primary/30 p-2 rounded-3xl text-white"
                                    name="fromInput"
                                />
                            </div>
                            <div className="flex flex-col items-center">
                                <p className="font-mono text-vl-secondary text-lg">{t(`${inspectTranslations}.buttons.label3`)}</p>
                                <input 
                                    placeholder={t(`${inspectTranslations}.buttons.placeholder`)}
                                    className="bg-vl-primary/30 p-2 rounded-3xl text-white"
                                    name="toInput"
                                />
                            </div>
                            <button
                                type="submit"
                                className="text-black bg-vl-primary p-2 font-bold rounded-lg cursor-pointer hover:shadow-[0_0_8px_2px_var(--color-vl-primary)] transition-shadow duration-300">
                                {t(`${inspectTranslations}.buttons.submit`)}
                            </button>
                            <span className="block w-full h-[2px] bg-vl-primary"></span>
                        </div>
                    </form>
                    <div className="bg-vl-secondary/20 w-full h-[200px] p-4 rounded-2xl text-white flex flex-col gap-3 overflow-y-scroll">
                        <p className="text-center text-lg font-mono text-vl-primary mb-2">{t(`${inspectTranslations}.tables.headerIndex`)}</p>
                        {userSelectedToInspectLines.map((el, index) => (
                            <div className="flex w-full items-center justify-between gap-2" key={index}>
                                <span>{el}</span>
                                <span>{sliceHTMLtext(fileSplitedFormatedText[el - 1] ?? '', 15)}</span>
                                <button
                                    type="button"
                                    className="hover:text-red-600 transition-text duration-300 cursor-pointer"
                                    onClick={() => handleDeleteLineByIndex({ tableElement: userSelectedToInspectLines, tableSetElement: setUserSelectedToInspectLines, lineIndex: el })}>
                                    <Trash />
                                </button>
                            </div>
                        ))}
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <button
                            className="text-black bg-red-500/70 p-2 font-bold rounded-lg cursor-pointer transition-shadow duration-300"
                            onClick={() => {setUserSelectedToInspectLines([]); showToast(t(`${inspectTranslations}.toast.clear`), t(`${inspectTranslations}.toast.clearCon`), 'success', Trash)}}>
                            {t(`${inspectTranslations}.buttons.clear`)}
                        </button>
                        <button 
                            className="text-black bg-vl-primary p-2 font-bold rounded-lg cursor-pointer transition-shadow duration-300"
                            onClick={async () => {const answer = await handleFetchToServerEndpoint({
                                selectedIndexes: userSelectedToInspectLines,
                                language: language,
                                fileText: fileSplitedFormatedText
                            })
                            showToast(t(`${inspectTranslations}.toast.started`), t(`${inspectTranslations}.toast.startedCon`), 'info', Network)
                            if (answer) {
                                showToast(t(`${inspectTranslations}.toast.connectedAI`), t(`${inspectTranslations}.toast.connectedAICon`), 'success', Check)
                                setAnswerAI(answer)
                            }
                            else {
                                showToast(t(`${inspectTranslations}.toast.errorAI`), t(`${inspectTranslations}.toast.errorAICon`), 'err', X)
                                setAnswerAI("Error has occured and AI response wasn't generated succesfully.")
                            }
                            setAnswerAIMenu(true)
                            }}>
                            {t(`${inspectTranslations}.buttons.inspect`)}
                        </button>
                        <button
                            onClick={() => {
                                const selectedLinesText = userSelectedToInspectLines.map(
                                    (index) => fileSplitedFormatedText[index]
                                );

                                const textToCopy = selectedLinesText.join('\n').replace(/<\/?[^>]+(>|$)/g, "")

                                navigator.clipboard.writeText(textToCopy);
                                showToast(t(`${inspectTranslations}.toast.copied`), t(`${inspectTranslations}.toast.copiedCon`), 'success', Clipboard)
                            }}
                            className="text-black bg-gray-500/70 p-2 font-bold rounded-lg cursor-pointer transition-shadow duration-300 col-span-2">
                            {t(`${inspectTranslations}.buttons.copy`)}
                        </button>
                    </div>
                    <div className="text-center text-vl-secondary">
                        <span>{t(`${inspectTranslations}.infoAI`)}</span>
                        <button
                            className="text-blue-400 cursor-pointer hover:underline"
                            onClick={() => analizeWithGoogleAI({
                                fileLines: fileSplitedFormatedText,
                                selectedIndexes: userSelectedToInspectLines,
                                language: language
                            })}>
                            {t(`${inspectTranslations}.clickHere`)}
                        </button>
                        <span>{t(`${inspectTranslations}.infoAI2`)}</span>
                    </div>
                </div>
                <div className={`w-[100dvw] h-[100dvh] top-0 left-0 bg-black/40 flex items-center justify-center ${answerAIMenu ? 'fixed animate-fadeIn' : 'hidden opacity-0'}`}>
                    <div className="w-[1500px] h-[800px] bg-[color-mix(in_srgb,var(--color-vl-secondary)_20%,_black)] rounded-2xl p-5 relative">
                        <div className="flex flex-col gap-4 items-center">
                            <button
                                className="absolute top-0 right-0 p-3 cursor-pointer"
                                onClick={() => setAnswerAIMenu(false)}
                            >
                                <X color="red" size={40} />
                            </button>
                            <h2 className="text-2xl font-mono text-vl-primary text-center">{t(`${inspectTranslations}.AI.header`)}</h2>
                            <span className="block w-full h-[2px] bg-vl-primary"></span>
                        </div>
                        <div className="
                            text-white 
                            prose 
                            prose-invert 
                            max-w-none 
                            [---]:text-inherit
                            
                            prose-th:py-4 prose-th:px-4
                            prose-td:py-4 prose-td:px-4
                            prose-td:vertical-align-top
                            
                            prose-table:mb-8
                            
                            prose-tr:border-b prose-tr:vl-primary/10
                            
                            whitespace-pre-line
                            leading-[20px]

                            overflow-scroll
                            max-h-[650px]
                            mt-6">
                            <Markdown rehypePlugins={[rehypeRaw]} remarkPlugins={[remarkGfm]}>{formatMarkdown(answerAI)}</Markdown>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Inspector