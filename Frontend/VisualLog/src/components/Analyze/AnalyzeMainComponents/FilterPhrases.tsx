import { use, useEffect, useMemo, useRef, useState, type Dispatch, type SetStateAction } from "react";
import { Bug, Calendar, Check, CircleAlert, CircleCheck, Equal, FastForward, Info, ListEnd, ListStart, Network, SquareText, X, XCircle } from "lucide-react";
import { useLanguage } from "../../../locales/TranslationContext";
import { resetFilterLines, updateGlobalSettingsCustomFilters, updateGlobalSettingsStatusFilters } from "../../../utils/AnalyzeMain/handlers";
import { FileFormater, filterLinesByCustomPhrase, filterLinesByStatuses } from "../../../utils/AnalyzeMain/functions";
import type { textElType } from "../AnalyzeMain";
import { useToast } from "../../Others/Toast";

interface FilterPhrasesProps {
    rigthMenuState: 'select' | 'quick' | 'operators' | 'filter' | 'inspector' | 'regex' | 'incident' | 'export' | null,
    setRigthMenuState: Dispatch<SetStateAction<'select' | 'quick' | 'operators' | 'filter' | 'inspector' | 'regex' | 'incident' | 'export' | null>>
    changeGlobalAnalyzeSettings: Dispatch<SetStateAction<any>>,
    globalAnalyzeSettings: any,
    fileRawText: string | null,
    textEL: textElType[]
    setTextEL: Dispatch<SetStateAction<textElType[]>>,
    setLines: Dispatch<SetStateAction<string>>
}

interface preSettingsFilterLogsStatusesTypes {
    error: boolean,
    warn: boolean,
    info: boolean,
    success: boolean,
    debug: boolean,
    time: boolean,
    ip: boolean
}

interface preSettingsFilterCustomStatusesTypes {
    states: {
        contains: boolean,
        equals: boolean,
        starts: boolean,
        ends: boolean
    },
    values: {
        contains: string,
        equals: string,
        starts: string,
        ends: string
    }
    other: {
        equalsStrictMatching: boolean
        startsStrictMatching: boolean
        endsStrictMatching: boolean
    }
}

function FilterPhrases({ 
    rigthMenuState, 
    setRigthMenuState, 
    changeGlobalAnalyzeSettings, 
    globalAnalyzeSettings, 
    fileRawText, 
    textEL,
    setTextEL,
    setLines 
}: FilterPhrasesProps) {
    const {t} = useLanguage()

    const [filtersState, setFilterState] = useState<boolean>(false)
    const [hideShowState, setHideShowState] = useState<boolean>(false)//FALSE - HIDE | TRUE - SHOW
    const [preSettingsFilterLogsStatuses, updatePreSettingsFilterLogsStatuses] = useState<preSettingsFilterLogsStatusesTypes>({
        error: false,
        warn: false,
        info: false,
        success: false,
        debug: false,
        time: false,
        ip: false
    })
    const [preSettingsFilterCustomStatuses, updatePreSettingsCustomStatuses] = useState<preSettingsFilterCustomStatusesTypes>({
        states: {
            contains: false,
            equals: false,
            starts: false,
            ends: false
        },
        values: {
            contains: "",
            equals: "",
            starts: "",
            ends: ""
        },
        other: {
            equalsStrictMatching: false,
            startsStrictMatching: false,
            endsStrictMatching: false
        }
    })

    const [filterLogsStatusesMenu, setFilterLogsStatusesMenu] = useState<boolean>(false)//filter by logs statuses menu
    const [customLogsFilterMenu, setCustomLogsFiltersMenu] = useState<boolean>(false)//custom user filters logs menu

    const {showToast} = useToast();

    //hide/show update
    useEffect(() => {
        changeGlobalAnalyzeSettings((prev:any) => ({
            ...prev,
            filter: {
                ...prev.filter,
                hideShowState: hideShowState
            }
        }))
    }, [hideShowState])

    const originalLines = useMemo<textElType[]>(() => {
        if (!fileRawText) return [];
        const formated = FileFormater({ rawText: fileRawText, settings: globalAnalyzeSettings})
        return formated.split('\n').map((line, index) => ({
            lineNumber: index + 1,
            content: line
        }));
    }, [fileRawText, globalAnalyzeSettings.filter]);

    useEffect(() => {
        if (!globalAnalyzeSettings) return;

        const isShowMode = globalAnalyzeSettings.filter.hideShowState === true;
        const hasActiveStatus = Object.values(globalAnalyzeSettings.filter.filterStatus).some(Boolean);
        const hasActiveCustom = Object.values(globalAnalyzeSettings.filter.customFilter.states).some(Boolean);

        if (!hasActiveStatus && !hasActiveCustom) {
            setTextEL(originalLines);
            return;
        }

        const custom = filterLinesByCustomPhrase({
            globalSettings: globalAnalyzeSettings,
            textEL: originalLines
        });

        if (isShowMode) {
            const statuses = filterLinesByStatuses({
                globalSettings: globalAnalyzeSettings,
                textEL: originalLines
            });

            const merged = new Map<number, textElType>();
            [...custom, ...statuses].forEach(el => {
                merged.set(el.lineNumber, el);
            });

            const finalLines = Array.from(merged.values()).sort((a, b) => a.lineNumber - b.lineNumber);
            setTextEL(finalLines);
        } else {
            const statuses = filterLinesByStatuses({
                globalSettings: globalAnalyzeSettings,
                textEL: custom
            });
            setTextEL(statuses);
        }
        showToast(t(`ana.rightSideMenu.filter.toast.changed`), t('ana.rightSideMenu.filter.toast.changeCon'), 'success', Check)
    }, [
        originalLines,
        globalAnalyzeSettings.filter.customFilter,
        globalAnalyzeSettings.filter.filterStatus,
        globalAnalyzeSettings.filter.hideShowState
    ]);

    const FILTERLOGSSTATUSESMENUFILTERELEMENTS = [
        {id: 'error', label: t('ana.rightSideMenu.filter.filterMenu.errors'), content: t('ana.rightSideMenu.filter.filterMenu.subErrors'), icon: <XCircle color="red" size={40}/>},
        {id: 'warn', label: t('ana.rightSideMenu.filter.filterMenu.warns'), content: t('ana.rightSideMenu.filter.filterMenu.subWarns'), icon: <CircleAlert color="orange" size={40}/>},
        {id: 'info', label: t('ana.rightSideMenu.filter.filterMenu.infos'), content: t('ana.rightSideMenu.filter.filterMenu.subInfos'), icon: <Info color="blue" size={40}/>},
        {id: 'success', label: t('ana.rightSideMenu.filter.filterMenu.success'), content: t('ana.rightSideMenu.filter.filterMenu.subSuccess'), icon: <CircleCheck color="green" size={40}/>},
        {id: 'debug', label: t('ana.rightSideMenu.filter.filterMenu.debug'), content: t('ana.rightSideMenu.filter.filterMenu.subDebug'), icon: <Bug color="purple" size={40}/>},
        {id: 'time', label: t('ana.rightSideMenu.filter.filterMenu.times'), content: t('ana.rightSideMenu.filter.filterMenu.subTimes'), icon: <Calendar color="gray" size={40}/>},
        {id: 'ip', label: t('ana.rightSideMenu.filter.filterMenu.ips'), content: t('ana.rightSideMenu.filter.filterMenu.subIps'), icon: <Network color="gray" size={40}/>},
    ]

    const CUSTOMFILTERSMENUELEMENTS = [
        {id: 'contains', label: t('ana.rightSideMenu.filter.customfilterMenu.label1'), content: t('ana.rightSideMenu.filter.customfilterMenu.desc1'), icon: <SquareText color="gray" size={40}/>},
        {id: 'equals', label: t('ana.rightSideMenu.filter.customfilterMenu.label2'), content: t('ana.rightSideMenu.filter.customfilterMenu.desc2'), icon: <Equal color="gray" size={40}/>},
        {id: 'starts', label: t('ana.rightSideMenu.filter.customfilterMenu.label3'), content: t('ana.rightSideMenu.filter.customfilterMenu.desc3'), icon: <ListStart color="gray" size={40}/>},
        {id: 'ends', label: t('ana.rightSideMenu.filter.customfilterMenu.label4'), content: t('ana.rightSideMenu.filter.customfilterMenu.desc4'), icon: <ListEnd color="gray" size={40}/>},
    ]

    return (
        <div
            className={`${rigthMenuState === 'filter' ? 'animate-fadeIn block' : 'hidden opacity-0'}`}
        >
            <div className="text-white">
                <button
                    className="absolute top-0 right-0 p-2 cursor-pointer"
                    onClick={() => setRigthMenuState(null)}
                >
                    <X color="red" size={40} />
                </button>
                <h2 className="text-xl text-vl-primary font-sans p-5 text-center">{t('ana.rightSideMenu.filter.header')}</h2>
                <div className="w-full h-full flex flex-col items-center gap-12">
                    <label className="relative inline-flex items-center cursor-pointer select-none">
                        <input type="checkbox" checked={filtersState} onChange={() => {
                            const nextState = !filtersState
                            setFilterState(nextState); 
                            
                            if (nextState === false) {
                                resetFilterLines({
                                    rawFile: fileRawText ? fileRawText : '',
                                    setTextEL: setTextEL,
                                    globalAnalyzeSettings: globalAnalyzeSettings,
                                    changeGlobalAnalyzeSettings: changeGlobalAnalyzeSettings,
                                    updatePreSettingsFilterLogsStatuses: updatePreSettingsFilterLogsStatuses,
                                    updatePreSettingsFilterCustom: updatePreSettingsCustomStatuses,
                                    showToast: showToast,
                                    t: t
                                })
                            }
                        }} className="sr-only peer"/>
                        <div 
                            className="w-11 h-6 bg-zinc-600 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full after:absolute after:start-[2px] after:top-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-vl-primary">
                        </div>
                        <span className="ms-3 text-sm font-medium text-gray-300">{t('ana.rightSideMenu.filter.turn')}</span>
                    </label>
                    <span className="block w-full h-[2px] bg-vl-primary"></span>
                    <label className="relative inline-flex items-center cursor-pointer select-none">
                        <input type="checkbox" disabled={!filtersState} checked={hideShowState} onChange={() => setHideShowState(!hideShowState)} className="sr-only peer"/>
                        <span className="text-sm font-bold uppercase transition-opacity duration-300 opacity-100 peer-checked:opacity-30 peer-disabled:opacity-50">
                            {t('ana.rightSideMenu.filter.hide')}
                        </span>
                        <div className="relative w-11 h-6 bg-zinc-600 rounded-full mx-3 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-disabled:opacity-50 peer-disabled:cursor-not-allowed">
                        </div>
                        <span className="text-sm font-bold uppercase transition-opacity duration-300 opacity-30 peer-checked:opacity-100 peer-disabled:opacity-50">
                            {t('ana.rightSideMenu.filter.show')}
                        </span>
                    </label>
                    <div className="flex flex-col items-center gap-6">
                        <button 
                            disabled={!filtersState}
                            className="text-black bg-vl-primary p-2 font-bold rounded-lg cursor-pointer enabled:hover:shadow-[0_0_8px_2px_var(--color-vl-primary)] disabled:opacity-50 disabled:cursor-not-allowed transition-shadow duration-300"
                            onClick={() => setFilterLogsStatusesMenu(true)}>
                        {t('ana.rightSideMenu.filter.filterLogsStatus')}
                        </button>
                        <button 
                            onClick={() => setCustomLogsFiltersMenu(true)}
                            disabled={!filtersState}
                            className="text-black bg-vl-primary p-2 font-bold rounded-lg cursor-pointer enabled:hover:shadow-[0_0_8px_2px_var(--color-vl-primary)] disabled:opacity-50 disabled:cursor-not-allowed transition-shadow duration-300"
                            >
                            {t('ana.rightSideMenu.filter.customFilters')}
                        </button>
                        <button
                            disabled={!filtersState}
                            className="text-black bg-vl-primary p-2 font-bold rounded-lg cursor-pointer enabled:hover:shadow-[0_0_8px_2px_var(--color-vl-primary)] disabled:opacity-50 disabled:cursor-not-allowed transition-shadow duration-300"
                            onClick={() => resetFilterLines({
                                rawFile: fileRawText ? fileRawText : '',
                                setTextEL: setTextEL,
                                globalAnalyzeSettings: globalAnalyzeSettings,
                                changeGlobalAnalyzeSettings: changeGlobalAnalyzeSettings,
                                updatePreSettingsFilterLogsStatuses: updatePreSettingsFilterLogsStatuses,
                                updatePreSettingsFilterCustom: updatePreSettingsCustomStatuses,
                                showToast: showToast,
                                t: t
                            })}>
                            {t('ana.rightSideMenu.filter.clear')}
                        </button>
                    </div>
                </div>
                <div className={`w-[100dvw] h-[100dvh] flex justify-center items-center top-0 left-0 bg-black/40 z-60 ${filterLogsStatusesMenu ? 'fixed' : 'hidden'}`}>
                    <div className="w-[95vw] h-[80vh] bg-[color-mix(in_srgb,var(--color-vl-secondary)_20%,_black)] rounded-2xl p-8 flex flex-col items-center">
                        <h2 className="text-vl-primary font-sans text-2xl mb-8">{t('ana.rightSideMenu.filter.filterMenu.header')}</h2>
                        <div className="md:grid md:grid-cols-3 flex flex-col gap-5 overflow-scroll">
                            {FILTERLOGSSTATUSESMENUFILTERELEMENTS.map((el:any, index:number) => (
                                <div key={index} className={`flex flex-col items-center justify-center gap-3 bg-vl-primary/10 p-5 rounded-xl ${index === 6 ? 'col-start-2' : ''}`}>
                                    {el.icon}
                                    <h2 className="text-lg font-mono text-vl-primary">{el.label}</h2>
                                    <h3 className="text-center font-mono text-md text-vl-secondary">{el.content}</h3>
                                    <label className="relative inline-flex items-center cursor-pointer select-none">
                                        <input type="checkbox" className="sr-only peer" checked={preSettingsFilterLogsStatuses?.[el.id as keyof preSettingsFilterLogsStatusesTypes]} onChange={(e) => {
                                            updatePreSettingsFilterLogsStatuses(prev => ({
                                                ...prev,
                                                [el.id]: e.target.checked
                                            }))
                                        }}/>
                                        <div className="relative w-11 h-6 bg-zinc-600 rounded-full mx-3 peer-checked:after:translate-x-full peer-checked:bg-vl-primary/50 after:absolute after:top-[2px] after:start-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                                    </label>
                                </div>
                            ))}
                        </div>
                        <div className="flex items-center gap-6 mt-8">
                            <button 
                                className="text-black bg-vl-primary p-2 font-bold rounded-lg cursor-pointer hover:shadow-[0_0_8px_2px_var(--color-vl-primary)] transition-shadow duration-300"
                                onClick={() => updateGlobalSettingsStatusFilters({
                                    globalSettingsChange: changeGlobalAnalyzeSettings,
                                    preStatusSettings: preSettingsFilterLogsStatuses,
                                    closeMenuStateChange: setFilterLogsStatusesMenu
                                })}>
                                {t('ana.rightSideMenu.filter.save')}
                            </button>
                            <button 
                                className="text-black bg-vl-primary p-2 font-bold rounded-lg cursor-pointer hover:shadow-[0_0_8px_2px_var(--color-vl-primary)] transition-shadow duration-300"
                                onClick={() => {
                                    setFilterLogsStatusesMenu(false)
                                    updatePreSettingsFilterLogsStatuses(globalAnalyzeSettings.filter.filterStatus)
                                }}>
                                {t('ana.rightSideMenu.filter.cancel')}
                            </button>
                        </div>
                    </div>
                </div>
                <div className={`w-[100dvw] h-[100dvh] flex items-center justify-center top-0 left-0 bg-black/40 z-60 ${customLogsFilterMenu ? 'fixed' : 'hidden'}`}>
                    <div className="w-[95vw] h-[80vh] bg-[color-mix(in_srgb,var(--color-vl-secondary)_20%,_black)] p-8 rounded-2xl flex flex-col items-center">
                        <h2 className="text-vl-primary font-sans text-2xl mb-8">{t('ana.rightSideMenu.filter.customfilterMenu.header')}</h2>
                        <div className="md:grid md:grid-cols-3 flex flex-col gap-6 overflow-scroll">
                            {CUSTOMFILTERSMENUELEMENTS.map((el:any, index:number) => (
                                <div key={index} className={`flex flex-col items-center gap-4 bg-vl-primary/10 p-5 rounded-xl ${index === 3 ? 'col-start-2' : ''}`}>
                                    {el.icon}
                                    <h3 className="text-center text-lg font-mono text-vl-primary">{el.label}</h3>
                                    <h4 className="text-center text-md font-mono text-vl-secondary">{el.content}</h4>
                                    <input 
                                        type="text"
                                        className="bg-vl-primary/30 py-2 px-4 rounded-xl text-vl-secondary"
                                        placeholder={t('ana.rightSideMenu.filter.customfilterMenu.placeholder')}
                                        maxLength={200}
                                        onChange={(e) => {
                                            updatePreSettingsCustomStatuses(prev => ({
                                                ...prev,
                                                values: {
                                                    ...prev.values,
                                                    [el.id]: e.target.value
                                                }
                                            }))
                                        }}
                                        value={preSettingsFilterCustomStatuses.values?.[el.id as keyof preSettingsFilterCustomStatusesTypes['values']]}
                                    />
                                    <label className="relative inline-flex items-center cursor-pointer select-none">
                                        <input 
                                            type="checkbox"
                                            className="sr-only peer"
                                            checked={preSettingsFilterCustomStatuses.states?.[el.id as keyof preSettingsFilterCustomStatusesTypes['states']]}
                                            onChange={(e) => {
                                                updatePreSettingsCustomStatuses(prev => ({
                                                    ...prev,
                                                    states: {
                                                        ...prev.states,
                                                        [el.id]: e.target.checked
                                                    }
                                                }))
                                            }}
                                        />
                                        <div className="relative w-11 h-6 bg-zinc-600 rounded-full mx-3 peer-checked:after:translate-x-full peer-checked:bg-vl-primary/50 after:absolute after:top-[2px] after:start-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                                    </label>
                                    {(index === 1 || index === 2 || index === 3) && (
                                        <label className="relative inline-flex items-center cursor-pointer select-none mt-3">
                                            <input
                                                type="checkbox"
                                                className="sr-only peer"
                                                onChange={(e) => {
                                                    updatePreSettingsCustomStatuses(prev => ({
                                                        ...prev,
                                                        other: {
                                                            ...prev.other,
                                                            [`${el.id}StrictMatching`]: e.target.checked
                                                        }
                                                    }))
                                                }}
                                                checked={preSettingsFilterCustomStatuses.other?.[`${el.id}StrictMatching` as keyof preSettingsFilterCustomStatusesTypes['other']]}
                                            />
                                            <div className="relative w-11 h-6 bg-zinc-600 rounded-full mx-3 peer-checked:after:translate-x-full peer-checked:bg-vl-primary/50 after:absolute after:top-[2px] after:start-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                                            <p className="text-vl-primary">{t('ana.rightSideMenu.filter.customfilterMenu.strict')}</p>
                                        </label>
                                    )}
                                </div>
                            ))}
                        </div>
                        <div className="flex items-center gap-6 mt-8">
                            <button
                                onClick={() => {
                                    updateGlobalSettingsCustomFilters({
                                        globalSettingsChange: changeGlobalAnalyzeSettings,
                                        preStatusSettings: preSettingsFilterCustomStatuses,
                                        closeMenuStateChange: setCustomLogsFiltersMenu
                                    })
                                }}
                                className="text-black bg-vl-primary p-2 font-bold rounded-lg cursor-pointer hover:shadow-[0_0_8px_2px_var(--color-vl-primary)] transition-shadow duration-300"
                            >
                                {t('ana.rightSideMenu.filter.save')}
                            </button>
                            <button
                                onClick={() => {
                                    setCustomLogsFiltersMenu(false)
                                    updatePreSettingsCustomStatuses({
                                        states: {
                                            ...globalAnalyzeSettings.filter.customFilter.states
                                        },
                                        values: {
                                            ...globalAnalyzeSettings.filter.customFilter.values
                                        },
                                        other: {
                                            ...globalAnalyzeSettings.filter.customFilter.other
                                        }
                                    })
                                }}
                                className="text-black bg-vl-primary p-2 font-bold rounded-lg cursor-pointer hover:shadow-[0_0_8px_2px_var(--color-vl-primary)] transition-shadow duration-300"
                            >
                                {t('ana.rightSideMenu.filter.cancel')}
                            </button>
                        </div>
                        <h3 className="text-center text-mono text-blue-400 my-4">{t('ana.rightSideMenu.filter.customfilterMenu.moreThanOneInfo')}</h3>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default FilterPhrases