import { useEffect, useRef, useState } from "react";
import { FileFormater, linesReader, readFile, removeUserPhrase } from "../../utils/AnalyzeMain/functions";
import { clearOperatorsLogicFilters, handleFilterOperatorLogicFunctionApply, handleSubmitCustomPhrase } from "../../utils/AnalyzeMain/handlers";
import LogViewer from "./AnalyzeMainComponents/LogViewer";
import AsideMenu from "./AnalyzeMainComponents/AsideMenu";
import SelectFiltersMenu from "./AnalyzeMainComponents/SelectFiltersMenu";
import QuickStats from "./AnalyzeMainComponents/QuickStats";
import LogicalOperators from "./AnalyzeMainComponents/LogicalOperators";
import FilterPhrases from "./AnalyzeMainComponents/FilterPhrases";
import Inspector from "./AnalyzeMainComponents/Inspector";
import Regex from "./AnalyzeMainComponents/Regex";
import IncidentAnalizer from "./AnalyzeMainComponents/IncidentAnalizer";
import ExportFile from "./AnalyzeMainComponents/ExportFile";
import { useLanguage } from "../../locales/TranslationContext";

export type textElType = {
  lineNumber: number;
  content: string;
};

interface FileElementProp {
    fileElement: File | null
}

export interface PinnedLinesInterface {
    index: number,
    line: string,
    note: string
}

function AnalyzeMain({ fileElement }: FileElementProp) {
    const {language} = useLanguage()
    const [file, setFile] = useState<File | null>(fileElement)//file for analyze
    const [fullRawFileString, setFullRawFileString] = useState<string | null>(null)//full raw file string (do not update it)
    const [fileText, setFileText] = useState<string>('')//raw text after file reader analyze
    const [lines, setLines] = useState<string>('')//lines of file
    const [formatedText, setFormatedText] = useState<string>('')//formated text of file
    const [textEl, setTextEl] = useState<textElType[]>([])//formated text of file and lines state
    const [error, setError] = useState<string | null>(null)//error state
    const [rigthMenuState, setRigthMenuState] = useState<'select' | 'quick' | 'operators' | 'filter' | 'inspector' | 'regex' | 'incident' | 'export' | null>(null)//right menu

    const [splitedFormatedText, setSplitedFormatedText] = useState<string[]>([])

    const [userSelectedToInspectLines, setUserSelectedToInspectLines] = useState<number[]>([])//table with lines index to inspect (Inspector.tsx)
    const [pinnedLines, setPinnedLines] = useState<PinnedLinesInterface[]>([])//pinned lines (for IncidentAnalizer.tsx)
    
    const divElRef = useRef<HTMLDivElement>(null)

    //settings for format function
    const [globalAnalyzeSttings, changeGlobalAnalyzeSettings] = useState({
        selectPharams: {
            visibleError: true,
            visibleWarn: true,
            visibleInfo: true,
            visibleSuccess: true, 
            visibleDATES: true,
            visibleIPs: true,
            visibleDebug: true,
            customPharams: []
        },
        logicalOperators: {
            customCommand: ''//user logic operation
        },
        filter: {
            hideShowState: false,//show only filters/hide filters
            filterStatus: {
                error: false,
                warn: false,
                info: false,
                success: false,
                debug: false,
                time: false,
                ip: false
            },
            customFilter: {
                //states on/off
                states: {
                    contains: false,
                    equals: false,
                    starts: false,
                    ends: false
                },
                //user filter phrases values
                values: {
                    contains: "",
                    equals: "",
                    starts: "",
                    ends: ""
                },
                other: {
                    equalsStrictMatching: false,//whitespaces and case sensitify
                    startsStrictMatching: false,//whitespaces and case sensitify for starts
                    endsStrictMatching: false
                }
            }
        }
    })

    useEffect(() => {
        setLines(String(textEl.map(el => el.content)))
    }, [textEl])

    //reads file
    useEffect(() => {
        if (file) {
            readFile({
                fileState: file
            })
            .then((res) => {
                setFileText(res)
                setFullRawFileString(res)
                return linesReader({rawText: res})//lines reader function
            })//file text updating
            .then((linesRes) => setLines(linesRes))
            .catch((reason) => setError(reason))//reader error response
        }
    }, [file])

    //formating string file
    useEffect(() => {
        if (!fileText) return
        const formatedString = FileFormater({rawText: fileText, settings: globalAnalyzeSttings})//formats function
        setFormatedText(formatedString)
    }, [fileText, globalAnalyzeSttings])

    //error logs
    useEffect(() => {
        if (error === null) return
        console.error("Error has occured: " + error)
    }, [error])

    useEffect(() => {
        if (language === 'pl') {
            document.title = `Visual Log - Panel analizy`
        }
        else {
            document.title = `Visual Log - Analize dashboard`
        }
    }, [language])

    useEffect(() => {
        if (rigthMenuState && divElRef.current) {
            divElRef.current.scrollTop = 0
        }
    }, [rigthMenuState])
    
    return (
        <>
            <div className="w-[100dvw] h-[100dvh] pt-30 md:p-10 relative overflow-hidden flex z-10">
                <div className="fixed inset-0 pointer-events-none">
                    <div className="absolute -left-20 -top-20 w-[900px] h-[800px] bg-emerald-600/30 rounded-full blur-[80px]" />
                    <div className="absolute -bottom-20 -right-20 w-[900px] h-[800px] bg-vl-primary/20 rounded-full blur-[80px]" />
                </div>
                <div className="md:grid md:grid-cols-[80%_1fr] flex flex-col items-center justify-center md:mt-20 gap-10 flex-1 min-h-0">
                    <LogViewer 
                        textEl={textEl}
                        setTextEl={setTextEl}
                        formatedText={formatedText} 
                        userSelectedToInspectLines={userSelectedToInspectLines}
                        setUserSelectedToInspectLines={setUserSelectedToInspectLines}
                        setRigthMenuState={setRigthMenuState}
                        setPinnedLines={setPinnedLines}
                        pinnedLines={pinnedLines}
                    />
                    <aside 
                        ref={divElRef}
                        className={`p-5 relative bg-black/40 w-full max-h-full rounded-2xl z-99 shadow-[0_0_15px_rgba(255,255,255,0.7)] flex flex-col items-center gap-5 overflow-y-scroll`}
                    >
                        <AsideMenu rigthMenuState={rigthMenuState} setRigthMenuState={setRigthMenuState}/>
                        <SelectFiltersMenu 
                            setRigthMenuState={setRigthMenuState} 
                            rigthMenuState={rigthMenuState}
                            globalAnalyzeSttings={globalAnalyzeSttings}
                            changeGlobalAnalyzeSettings={changeGlobalAnalyzeSettings}
                            handleSubmitCustomPhrase={handleSubmitCustomPhrase}
                            removeUserPhrase={removeUserPhrase}
                        />
                        <QuickStats 
                            rigthMenuState={rigthMenuState}
                            setRigthMenuState={setRigthMenuState}
                            globalAnalyzeSttings={globalAnalyzeSttings}
                            fileText={fileText}
                        />
                        <LogicalOperators 
                            rigthMenuState={rigthMenuState}
                            setRigthMenuState={setRigthMenuState}
                            handleFilterOperatorLogicFunctionApply={handleFilterOperatorLogicFunctionApply}
                            fullRawFileString={fullRawFileString}
                            setFileText={setTextEl}
                            TextFile={textEl}
                            setLines={setLines}
                            clearOperatorsLogicFilters={clearOperatorsLogicFilters}
                            globalAnalyzeSettings={globalAnalyzeSttings}
                        />
                        <FilterPhrases 
                            rigthMenuState={rigthMenuState}
                            setRigthMenuState={setRigthMenuState}
                            changeGlobalAnalyzeSettings={changeGlobalAnalyzeSettings}
                            globalAnalyzeSettings={globalAnalyzeSttings}
                            fileRawText={fullRawFileString}
                            textEL={textEl}
                            setTextEL={setTextEl}
                            setLines={setLines}
                        /> 
                        <Inspector 
                            rightMenuState={rigthMenuState}
                            setRigthMenuState={setRigthMenuState}
                            fileSplitedFormatedText={fullRawFileString ? fullRawFileString?.split(/\r?\n/) : []}
                            userSelectedToInspectLines={userSelectedToInspectLines}
                            setUserSelectedToInspectLines={setUserSelectedToInspectLines}
                            textEL={textEl}
                        />
                        <Regex
                            rightMenuState={rigthMenuState}
                            setRigthMenuState={setRigthMenuState}
                            fullRawText={fullRawFileString}
                            setFileText={setFileText}
                            textEL={textEl}
                            setTextEL={setTextEl}
                            globalAnalyzeSettings={globalAnalyzeSttings}
                        />
                        <IncidentAnalizer 
                            rigthMenuState={rigthMenuState}
                            setRigthMenuState={setRigthMenuState}
                            pinnedLines={pinnedLines}
                            setPinnedLines={setPinnedLines}
                            fileRawText={fullRawFileString}
                        />
                        <ExportFile 
                            rigthMenuState={rigthMenuState}
                            setRigthMenuState={setRigthMenuState}
                            textEL={textEl}
                        />
                    </aside>
                </div>
            </div>
        </>
    )
}

export default AnalyzeMain