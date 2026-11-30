import { memo, useEffect, useState, type Dispatch, type SetStateAction } from "react";
import { useLanguage } from "../../../locales/TranslationContext";
import { Pin, Plus, Search, Trash, X } from "lucide-react";
import { handleSelectLineByIndexSubmit } from "../../../utils/AnalyzeMain/handlers";
import type { PinnedLinesInterface, textElType } from "../AnalyzeMain";
import { useToast } from "../../Others/Toast";

interface LogViewerProps {
    textEl: textElType[],
    setTextEl: Dispatch<SetStateAction<textElType[]>>
    formatedText: string,
    userSelectedToInspectLines: number[],
    setUserSelectedToInspectLines: Dispatch<SetStateAction<number[]>>,
    setRigthMenuState: Dispatch<SetStateAction<'select' | 'quick' | 'operators' | 'filter' | 'inspector' | 'regex' | 'incident' | 'export' | null>>,
    setPinnedLines: Dispatch<SetStateAction<PinnedLinesInterface[]>>,
    pinnedLines: PinnedLinesInterface[]
}

const LogViewer = memo(function LogViewer({
    textEl,
    setTextEl,
    formatedText,
    userSelectedToInspectLines,
    setUserSelectedToInspectLines,
    setRigthMenuState,
    setPinnedLines,
    pinnedLines
}: LogViewerProps) {
    const { t } = useLanguage()
    const {showToast} = useToast()
    const [clickedLine, setClickedLine] = useState<number>(0)//number of line ( 0 = none )

    useEffect(() => {
        const splitedFormatedText = formatedText.split('\n')
        const mapedLines = splitedFormatedText.map((el, i) => ({
            lineNumber: i + 1,
            content: el
        }))
        setTextEl(mapedLines)
    }, [formatedText])

    return (
        <div
            className="p-5 relative z-99 bg-black/50 w-full h-full rounded-2xl shadow-[0_0_15px_rgba(255,255,255,0.7)] overflow-scroll"
        >
            <div className="flex flex-col gap-2 max-h-full">
                {textEl?.map((el, _) => {
                    const index = el.lineNumber
                    return (
                        <div className="relative" key={index}>
                            <div
                                className="flex gap-5 items-center opacity-90 hover:opacity-100 hover:bg-white/20 cursor-pointer"
                                onClick={() => setClickedLine(index)}
                            >
                                <pre className={`leading-7 ${Array.isArray(pinnedLines) && pinnedLines.some(el => el.index === index) ? 'text-red-400' : 'text-vl-primary'}`}>{index}</pre>
                                <div
                                    className="text-white leading-7 whitespace-pre-wrap"
                                    dangerouslySetInnerHTML={{ __html: el.content }}>
                                </div>
                            </div>
                            <div className={`py-2 px-4 top-full z-99 bg-vl-surface border-2 border-vl-primary ${clickedLine === index ? 'animate-fadeIn absolute' : 'hidden opacity-0'}`}>
                                <div className="flex items-center">
                                    <div className="flex items-center flex-col">
                                        <button
                                            className="cursor-pointer"
                                            onClick={() => setClickedLine(0)}>
                                            <X color="red" size={30} />
                                        </button>
                                    </div>
                                    <span className="block w-[2px] self-stretch bg-vl-primary mx-5"></span>
                                    <div className="flex items-center flex-col">
                                        <h2 className="text-vl-primary">{t('ana.lineClickedMenu.text')}</h2>
                                        <span
                                            dangerouslySetInnerHTML={{ __html: el.content || '' }}
                                            className="text-white"
                                        />
                                    </div>
                                    <span className="block w-[2px] self-stretch bg-vl-primary mx-5"></span>
                                    <div className="flex items-center flex-col">
                                        <h2 className="text-vl-primary">{t('ana.lineClickedMenu.rawHTML')}</h2>
                                        <span className="text-white">{el.content}</span>
                                    </div>
                                    <span className="block w-[2px] self-stretch bg-vl-primary mx-5"></span>
                                    <div className="flex gap-4">
                                        <div className="flex items-center flex-col">
                                            <button
                                                className="text-white flex flex-col items-center text-sm cursor-pointer select-none hover:text-vl-secondary transition-text duration-300"
                                                onClick={() => {
                                                    handleSelectLineByIndexSubmit({
                                                        e: null,
                                                        tableSetElement: setUserSelectedToInspectLines,
                                                        tableElement: userSelectedToInspectLines,
                                                        textEL: textEl,
                                                        lineNumberForUpdate: index,
                                                        showToast: showToast,
                                                        t: t
                                                    })
                                                    setRigthMenuState('inspector')
                                                }}>
                                                <Search size={30} />
                                                <span>{t('ana.rightSideMenu.logViewer.analize')}</span>
                                            </button>
                                        </div>
                                        <div className="flex items-center flex-col">
                                            <button
                                                className="text-white flex flex-col items-center text-sm cursor-pointer select-none hover:text-vl-secondary transition-text duration-300"
                                                onClick={() => {
                                                    const line = index
                                                    setPinnedLines((prev: any) =>
                                                        prev.some((el: any) => el.index === line)
                                                            ? prev.filter((item: any) => item.index !== line)
                                                            : [...prev, { index: line, line: el.content, note: '' }]
                                                    )
                                                    if (!pinnedLines.some((el:any) => el.index === line)) { 
                                                        showToast(t(`ana.rightSideMenu.incident.toast.added`), t(`ana.rightSideMenu.incident.toast.addedCon`), 'success', Plus)
                                                    }
                                                    else {
                                                        showToast(t(`ana.rightSideMenu.incident.toast.unpinned`), t(`ana.rightSideMenu.incident.toast.unpinnedCon`), 'success', Trash)
                                                    }
                                                }}
                                            >
                                                <Pin size={30} />
                                                <span>{pinnedLines.some(el => el.index === index) ? t('ana.rightSideMenu.logViewer.unpin') : t('ana.rightSideMenu.logViewer.pin')}</span>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
})

export default LogViewer