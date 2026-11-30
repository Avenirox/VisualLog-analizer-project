import { useEffect, useState, type Dispatch, type SetStateAction } from "react"
import { useLanguage } from "../../../locales/TranslationContext"
import { ChevronDown, ChevronUp, Clipboard, Code, Download, LucideSquareExclamationPoint, Plus, Square, SquareArrowDown, SquareText, Trash, UserShield, X } from "lucide-react"
import type { PinnedLinesInterface } from "../AnalyzeMain"
import { addOwnSummary, calculateSummary, exportIncidents, filterArtifacts, translateUserRegex } from "../../../utils/AnalyzeMain/functions"
import { useToast } from "../../Others/Toast"

interface IncidentAnalizerProps {
    rigthMenuState: string | null,
    setRigthMenuState: Dispatch<SetStateAction<'select' | 'quick' | 'operators' | 'filter' | 'inspector' | 'regex' | 'incident' | 'export' | null>>,
    pinnedLines: PinnedLinesInterface[],
    setPinnedLines: Dispatch<SetStateAction<PinnedLinesInterface[]>>,
    fileRawText: string | null
}

function IncidentAnalizer({ rigthMenuState, setRigthMenuState, pinnedLines, setPinnedLines, fileRawText }: IncidentAnalizerProps) {
    const {t, language} = useLanguage()
    const { showToast } = useToast()
    const [detectedArtifacts, setArtifacts] = useState<any[]>()
    const [allArtifacts, setAllArtifacts] = useState<any[]>()//do not update it!
    const incidentTranslate = 'ana.rightSideMenu.incident'
    const [toolTip, setToolTip] = useState<{ text: string; x: number; y: number } | null>(null)
    const [detectedOpened, setDetectedOpened] = useState<string | null>(null)

    const [whitelistedValues, updateWhitelistedValues] = useState<{phrases: string[] | null}>({
        phrases: null
    })

    const [userSummaries, setUserSummaries] = useState<{name: string, regex: string, caseSens: boolean}[]>([])

    const [exportFileMenuType, setExportFileMenuType] = useState<boolean>(false);
    const [fileType, setFileType] = useState<'TXT' | 'MD' | 'HTML'>('TXT')

    useEffect(() => {
        console.log(userSummaries)
    }, [userSummaries])

    useEffect(() => {
        console.log(pinnedLines);

        const results = calculateSummary({ pinnedLines: pinnedLines, userSummaries: userSummaries })
        setArtifacts(results)
        setAllArtifacts(results)
    }, [pinnedLines, userSummaries])

    useEffect(() => {
        console.log(detectedArtifacts)
    }, [detectedArtifacts])

    const DETECTEDUIELEMENTS = [
        { type: 'ip', header: t(`${incidentTranslate}.detected.ip`) },
        { type: 'mac', header: t(`${incidentTranslate}.detected.mac`) },
        { type: 'emailUser', header: t(`${incidentTranslate}.detected.emailsUser`) },
        { type: 'httpEndpoint', header: t(`${incidentTranslate}.detected.endpoints`) },
        { type: 'httpError', header: t(`${incidentTranslate}.detected.errors`) },
        { type: 'secret', header: t(`${incidentTranslate}.detected.secret`) },
        { type: 'linuxMacFiles', header: t(`${incidentTranslate}.detected.linux`) },
        { type: 'windowsFiles', header: t(`${incidentTranslate}.detected.windows`) },
        { type: 'timestamp', header: t(`${incidentTranslate}.detected.time`) },
        { type: 'status', header: t(`${incidentTranslate}.detected.status`) },
    ]

    const ALLGROUPEDELEMENTS = [
        ...DETECTEDUIELEMENTS,
        ...(userSummaries ?? []).map(({ name, regex }) => ({
            type: name,
            header: name
        }))
    ]

    const groupedArtifacts = Array.from(
        (detectedArtifacts ?? []).reduce((acc, item) => {
            const key = `${item.type}::${item.content}`;

            if (!acc.has(key)) {
                acc.set(key, {
                    type: item.type,
                    content: item.content,
                    id: [item.id],
                    count: 1
                });
            }
            else {
                const existing = acc.get(key);
                existing.id.push(item.id);
                existing.count += 1;
            }
            return acc
        }, new Map<string, any[]>()).values()
    );

    return (
        <>
            <div
                className={`${rigthMenuState === 'incident' ? 'animate-fadeIn block' : 'hidden opacity-0'}`}
            >
                <div className="text-white">
                    <button
                        className="absolute top-0 right-0 p-2 cursor-pointer"
                        onClick={() => setRigthMenuState(null)}
                    >
                        <X color="red" size={40} />
                    </button>
                    <h2 className="text-xl text-vl-primary font-sans p-5 text-center">{t(`${incidentTranslate}.header`)}</h2>
                    <span className="block w-full h-[2px] bg-vl-primary mb-5"></span>
                    <h3 className="text-lg text-vl-primary font-mono text-center mb-5">{t(`${incidentTranslate}.summary`)}</h3>
                    <div className="flex flex-col items-center gap-5">
                        {ALLGROUPEDELEMENTS.map(UIel => (
                            <div className="w-full">
                                <button 
                                    className="text-vl-primary text-md text-center m-5 cursor-pointer hover:underline flex items-center gap-5"
                                    onClick={() => {
                                        if (detectedOpened === UIel.type) {
                                            setDetectedOpened(null)
                                        }
                                        else {
                                            setDetectedOpened(UIel.type)
                                        }}
                                    }>
                                    {UIel.header}
                                    {detectedOpened === UIel.type ? <ChevronDown/> : <ChevronUp/>}
                                </button>
                                <div className={`${detectedOpened === UIel.type ? 'animate-fadeIn block' : 'opacity-0 hidden'}`}>
                                    <table className="table-fixed w-full text-sm border-collapse text-center">
                                        <thead className="bg-vl-primary/20 p-1 rounded-xl">
                                            <tr>
                                                <th className="border-r-2 border-vl-primary">{t(`${incidentTranslate}.table.line`)}</th>
                                                <th className="border-r-2 border-vl-primary">{t(`${incidentTranslate}.table.content`)}</th>
                                                <th>{t(`${incidentTranslate}.table.count`)}</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {
                                                groupedArtifacts?.filter((el:any) => el.type === UIel.type)
                                                    .sort((a:any, b:any) => b.count - a.count)
                                                    .map((el:any, index:number) => {
                                                        const isLong = el.content.length > 6
                                                        const shortText = isLong ? `${el.content.slice(0, 6)}...` : el.content

                                                        const isLongIds = el.id.length > 6
                                                        const shortIdsText = isLongIds ? `${el.id.join(', ').slice(0,6)}...` : el.id.join(', ')

                                                        return (
                                                            <tr key={index}>
                                                                <td 
                                                                    className="border-r-2 border-vl-primary"
                                                                    
                                                                    onMouseEnter={(e) => {
                                                                        isLongIds && setToolTip({
                                                                            text: el.id.join(', '),
                                                                            x: Math.max(10, Math.min(e.clientX + 12, window.innerWidth - 290)),
                                                                            y: Math.max(10, Math.min(e.clientY + 12, window.innerHeight - 70))
                                                                        })
                                                                    }}
                                                                    
                                                                    onMouseMove={(e) => {
                                                                        isLongIds && setToolTip({
                                                                            text: el.id.join(', '),
                                                                            x: Math.max(10, Math.min(e.clientX + 12, window.innerWidth - 290)),
                                                                            y: Math.max(10, Math.min(e.clientY + 12, window.innerHeight - 70))
                                                                        })
                                                                    }}
                                                                    
                                                                    onMouseLeave={() => setToolTip(null)}>
                                                                                                                                                                           
                                                                    {shortIdsText}
                                                                </td>
                                                                <td
                                                                    className={`max-w-0 ${isLong ? 'cursor-help' : ''} border-r-2 border-vl-primary`}

                                                                    onMouseEnter={(e) => {
                                                                        isLong && setToolTip({
                                                                            text: el.content,
                                                                            x: Math.max(10, Math.min(e.clientX + 12, window.innerWidth - 290)),
                                                                            y: Math.max(10, Math.min(e.clientY + 12, window.innerHeight - 70))
                                                                        })
                                                                    }}

                                                                    onMouseMove={(e) => {
                                                                        isLong && setToolTip({
                                                                            text: el.content,
                                                                            x: Math.max(10, Math.min(e.clientX + 12, window.innerWidth - 290)),
                                                                            y: Math.max(10, Math.min(e.clientY + 12, window.innerHeight - 70))
                                                                        })
                                                                    }}

                                                                    onMouseLeave={() => {
                                                                        setToolTip(null)
                                                                    }}
                                                                    
                                                                    onClick={() => {
                                                                        showToast(t(`${incidentTranslate}.toast.header`), t(`${incidentTranslate}.toast.text`), 'info', Clipboard)
                                                                    }}>
                                                                    
                                                                    {shortText}
                                                                </td>
                                                                <td>{el.count}</td>
                                                            </tr>
                                                        )

                                                    })}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        ))}
                        <span className="block w-full h-[2px] bg-vl-primary"></span>
                        <div className="w-full">
                            <h2 className="text-lg text-vl-primary font-mono text-center mb-5">{t(`${incidentTranslate}.whitelist.header`)}</h2>
                            <div className="flex flex-col gap-5">
                                <div className="flex items-center flex-col gap-1">
                                    <label className="text-vl-secondary" htmlFor="addPhraseInput">{t(`${incidentTranslate}.whitelist.addPhrase`)}</label>
                                    <form 
                                        className="flex gap-3"
                                        onSubmit={(e) => {
                                            e.preventDefault();
                                            const inputElement = new FormData(e.currentTarget);
                                            if (inputElement.get('addPhraseInput') === null) return
                                            const value = String(inputElement.get('addPhraseInput'));

                                            if (whitelistedValues.phrases?.includes(value)) {
                                                showToast(t(`${incidentTranslate}.toast.exists`), t(`${incidentTranslate}.toast.existsCon`), 'err', X)
                                                return
                                            }

                                            const nextWhitelistedLines = {
                                                phrases: whitelistedValues.phrases === null ? [value] : [...whitelistedValues.phrases, value]
                                            };
                                            updateWhitelistedValues(nextWhitelistedLines)

                                            const filtered = filterArtifacts({ detectedArtifacts: detectedArtifacts, userWhitelist: nextWhitelistedLines })
                                            setArtifacts(filtered)
                                            showToast(t(`${incidentTranslate}.toast.whiteAdd`), t(`${incidentTranslate}.toast.whiteAddCon`), 'success', Plus)

                                            e.currentTarget.reset()
                                        }}
                                    >
                                        <input
                                            className="bg-vl-primary/30 py-2 px-4 rounded-xl text-vl-secondary"
                                            name="addPhraseInput"
                                            id="addPhraseInput"
                                            placeholder={t(`${incidentTranslate}.whitelist.addPhraseEx`)}
                                        />
                                        <button
                                            type="submit"
                                            className="text-black bg-vl-primary p-2 font-bold rounded-lg cursor-pointer hover:shadow-[0_0_8px_2px_var(--color-vl-primary)] transition-shadow duration-300"
                                        >
                                            {t(`${incidentTranslate}.whitelist.save`)}
                                        </button>
                                    </form>
                                    <div className="bg-vl-secondary/20 mt-3 w-full h-[200px] p-4 rounded-2xl text-white flex flex-col gap-3 overflow-y-scroll">
                                        {whitelistedValues.phrases && whitelistedValues.phrases.map((el: any, index: number) => (
                                            <div className="flex w-full items-center justify-between gap-2" key={index}>
                                                <span>{el}</span>
                                                <button
                                                    type="button"
                                                    className="hover:text-red-600 transition-text duration-300 cursor-pointer"
                                                    onClick={() => {
                                                        const withoutDeleted = whitelistedValues.phrases?.filter(phrase => 
                                                            phrase !== el
                                                        );
                                                        updateWhitelistedValues({ phrases: withoutDeleted?.length === 0 || withoutDeleted === undefined ? null : withoutDeleted });
                                                        const filtered = filterArtifacts({ detectedArtifacts: allArtifacts, userWhitelist: { phrases: withoutDeleted?.length === 0 || withoutDeleted === undefined ? null : withoutDeleted}});
                                                        setArtifacts(filtered)
                                                    }}>
                                                    <Trash />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                        <span className="block w-full h-[2px] bg-vl-primary"></span>
                        <div className="w-full">
                            <h2 className="text-lg text-vl-primary font-mono text-center mb-5">{t(`${incidentTranslate}.addOwn.header`)}</h2>
                            <form 
                                className="flex flex-col gap-5 items-center" 
                                onSubmit={(e) => {
                                    e.preventDefault();

                                    const element = new FormData(e.currentTarget);
                                    const nameValue = String(element.get('ownNameInput'));
                                    const regexValue = String(element.get('ownRegexInput'));
                                    const csValue = Boolean(element.get('caseSensInput'));
                                    if (!nameValue || !nameValue) {
                                        showToast(t(`${incidentTranslate}.toast.empty`), t(`${incidentTranslate}.toast.emptyCon`), 'warn', LucideSquareExclamationPoint)
                                        return
                                    }

                                    const newSummary = addOwnSummary({ summaries: userSummaries, newSummaryEL: {name: nameValue, regex: regexValue, caseSens: csValue}, showState: showToast, t: t})
                                    setUserSummaries(newSummary)
                                }}>
                                <div className="flex flex-col gap-1 items-left">
                                    <label htmlFor="ownNameInput">{t(`${incidentTranslate}.addOwn.name`)}</label>
                                    <input
                                        type="text"
                                        maxLength={30}
                                        placeholder={t(`${incidentTranslate}.addOwn.placeholder`)}
                                        name="ownNameInput"
                                        id="ownNameInput"
                                        className="bg-vl-primary/30 py-2 px-4 rounded-xl text-vl-secondary"
                                    />
                                </div>
                                <div className="flex flex-col gap-1 items-left">
                                    <label htmlFor="ownRegexInput">{t(`${incidentTranslate}.addOwn.regex`)}</label>
                                    <input
                                        type="text"
                                        maxLength={30}
                                        placeholder={t(`${incidentTranslate}.addOwn.placeholder2`)}
                                        id="ownRegexInput"
                                        name="ownRegexInput"
                                        className="bg-vl-primary/30 py-2 px-4 rounded-xl text-vl-secondary"
                                    />
                                </div>
                                <label className="relative inline-flex items-center cursor-pointer select-none">
                                    <input 
                                        type="checkbox" 
                                        className="sr-only peer" 
                                        name="caseSensInput"
                                    />
                                    <div
                                        className="w-11 h-6 bg-zinc-600 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full after:absolute after:start-[2px] after:top-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-vl-primary">
                                    </div>
                                    <span className="ms-3 text-sm font-medium text-gray-300">{t(`${incidentTranslate}.addOwn.cs`)}</span>
                                </label>
                                <button
                                    type="submit"
                                    className="w-[50%] text-black bg-vl-primary p-2 font-bold rounded-lg cursor-pointer hover:shadow-[0_0_8px_2px_var(--color-vl-primary)] transition-shadow duration-300">
                                    {t(`${incidentTranslate}.addOwn.save`)}
                                </button>
                                <div className="bg-vl-secondary/20 mt-3 w-full h-[200px] p-4 rounded-2xl text-white flex flex-col gap-3 overflow-y-scroll">
                                        <p className="text-sm text-vl-primary text-center">{t(`${incidentTranslate}.addOwn.table.name`)} | {t(`${incidentTranslate}.addOwn.table.regex`)} | {t(`${incidentTranslate}.addOwn.table.cs`)} | {t(`${incidentTranslate}.addOwn.table.act`)}</p>
                                        {userSummaries && userSummaries.map((el: any, index: number) => (
                                            <div className="flex w-full items-center justify-between gap-2" key={index}>
                                                <span
                                                    className={`select-none ${el.name.length > 6 ? 'cursor-help' : ''}`}
                                                    onMouseEnter={(e) => {
                                                        el.name.length > 6 && setToolTip({
                                                            text: el.name,
                                                            x: Math.max(10, Math.min(e.clientX + 12, window.innerWidth - 290)),
                                                            y: Math.max(10, Math.min(e.clientY + 12, window.innerHeight - 70))
                                                        })
                                                    }}

                                                    onMouseMove={(e) => {
                                                        el.name.length > 6 && setToolTip({
                                                            text: el.name,
                                                            x: Math.max(10, Math.min(e.clientX + 12, window.innerWidth - 290)),
                                                            y: Math.max(10, Math.min(e.clientY + 12, window.innerHeight - 70))
                                                        })
                                                    }}

                                                    onMouseLeave={() => {
                                                        setToolTip(null)
                                                    }}
                                                    
                                                    >
                                                    {el.name.length > 6 ? el.name.slice(0,6) + '...' : el.name}
                                                </span>
                                                <span
                                                    className={`select-none ${el.name.length > 6 ? 'cursor-help' : ''}`}

                                                    onMouseEnter={(e) => {
                                                        el.regex.length > 6 && setToolTip({
                                                            text: el.regex,
                                                            x: Math.max(10, Math.min(e.clientX + 12, window.innerWidth - 290)),
                                                            y: Math.max(10, Math.min(e.clientY + 12, window.innerHeight - 70))
                                                        })
                                                    }}

                                                    onMouseMove={(e) => {
                                                        el.regex.length > 6 && setToolTip({
                                                            text: el.regex,
                                                            x: Math.max(10, Math.min(e.clientX + 12, window.innerWidth - 290)),
                                                            y: Math.max(10, Math.min(e.clientY + 12, window.innerHeight - 70))
                                                        })
                                                    }}

                                                    onMouseLeave={() => {
                                                        setToolTip(null)
                                                    }}

                                                >
                                                    {el.regex.length > 6 ? el.regex.slice(0,6) + '...' : el.regex}
                                                </span>
                                                <span>{String(el.caseSens)}</span>
                                                <button
                                                    type="button"
                                                    className="hover:text-red-600 transition-text duration-300 cursor-pointer"
                                                    onClick={() => {
                                                        const withoutDeleted = userSummaries.filter(suma => 
                                                            suma.name !== el.name
                                                        );
                                                        setUserSummaries(withoutDeleted)
                                                    }}>
                                                    <Trash />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                            </form>
                        </div>
                        <span className="block w-full h-[2px] bg-vl-primary"></span>
                        <div className="w-full flex items-center flex-col">
                            <h2 className="text-lg text-vl-primary font-mono text-center mb-5">{t(`${incidentTranslate}.export.header`)}</h2>
                            <div className="relative">
                                <div className="flex flex-col items-center gap-5">
                                    <div className="flex items-center gap-3">
                                        <button
                                            onClick={() => setExportFileMenuType(!exportFileMenuType)}
                                            className="text-black bg-vl-primary p-2 font-bold rounded-lg cursor-pointer hover:shadow-[0_0_8px_2px_var(--color-vl-primary)] transition-shadow duration-300">
                                            {t(`${incidentTranslate}.export.selectFile`)}
                                        </button>
                                        <p className="text-sm text-vl-primary">{t(`${incidentTranslate}.export.chosen`)}<span className="font-bold">{fileType}</span></p>
                                    </div>
                                    <button
                                        className="text-black bg-vl-primary p-2 font-bold rounded-lg cursor-pointer hover:shadow-[0_0_8px_2px_var(--color-vl-primary)] transition-shadow duration-300"
                                        onClick={() => {exportIncidents({ artifacts: groupedArtifacts, exportType: fileType, lang: language}); showToast(t(`${incidentTranslate}.toast.export`), t(`${incidentTranslate}.toast.exportCon`), 'info', Download)}}>
                                        {t(`${incidentTranslate}.export.export`)}
                                    </button>
                                </div>
                                {exportFileMenuType && (
                                    <div className="absolute bottom-full bg-vl-surface p-2 left-1/2 -translate-x-1/2 shadow-[0_0_8px_2px_var(--color-vl-primary)] flex flex-col gap-3">
                                        <button
                                            onClick={() => {setFileType('HTML'); setExportFileMenuType(false)}}
                                            className="flex items-center gap-2 bg-vl-primary/20 hover:bg-vl-primary/30 cursor-pointer py-2 px-3">
                                            <Code size={20} />HTML
                                        </button>
                                        <button 
                                            onClick={() => {setFileType('TXT'); setExportFileMenuType(false)}}
                                            className="flex items-center gap-2 bg-vl-primary/20 hover:bg-vl-primary/30 cursor-pointer py-2 px-3">
                                            <SquareText size={20}/>TXT
                                        </button>
                                        <button 
                                            onClick={() => {setFileType('MD'); setExportFileMenuType(false)}}
                                            className="flex items-center gap-2 bg-vl-primary/20 hover:bg-vl-primary/30 cursor-pointer py-2 px-3">
                                            <SquareArrowDown size={20} />MarkDown
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
                {toolTip && (
                    <div
                        style={{ top: toolTip.y, left: toolTip.x }}
                        className="fixed z-50 p-2 text-sm bg-black text-vl-primary max-w-[290px] break-all pointer-events-none">
                        {toolTip.text}
                    </div>
                )}
            </div>
        </>
    )
}

export default IncidentAnalizer