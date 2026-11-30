import type React from "react"
import type { Dispatch, SetStateAction, SubmitEventHandler } from "react"
import { FileFormater, filterByUserOperationsLogic, linesReader } from "./functions"
import type { textElType } from "../../components/Analyze/AnalyzeMain"
import { useToast } from "../../components/Others/Toast"
import { useLanguage } from "../../locales/TranslationContext"
import { Check, Plus, Trash, X } from "lucide-react"

//inteface for function
interface handleSubmitCustomPhraseTypes {
    updateSettings: Dispatch<SetStateAction<any>>
}

//submit custom phrase handler
export function handleSubmitCustomPhrase({updateSettings}: handleSubmitCustomPhraseTypes) {
    const {showToast} = useToast()
    const {t} = useLanguage()
    return (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()//do not refresh website
        const data = new FormData(e.currentTarget)

        const phraseName = data.get('customPhrase')//gets phrase name input from name
        const phraseColor = data.get('colorPhrase')//gets color value

        //push to table custom phrase
        updateSettings((prev: any) => {
            const currentPhrases = prev?.selectPharams?.customPharams || []
            const isDuplicate = currentPhrases.some((item: any) => {
                return item.phrase.toLowerCase() === phraseName?.toString().toLowerCase()
            })
            if (isDuplicate) {
                return prev
            }
            return {
                ...prev,
                selectPharams: {
                    ...prev.selectPharams,
                    customPharams: [
                        ...(currentPhrases),
                        {phrase: phraseName, color: phraseColor}
                    ]
                }
            }
        })
        showToast(t('ana.rightSideMenu.select.toast.added'), t('ana.rightSideMenu.select.toast.addedCon'), 'success', Check)
    }
}

interface handleFilterOperatorLogicFunctionApplyTypes {
    textEL: textElType[],
    commandText: string,
    setTextEL: Dispatch<SetStateAction<textElType[]>>,
    showToast: (header: string, text: string, type: any, icon: any) => void,
    t: (path: string, variables?: Record<string, string | number> | undefined) => string
}

export function handleFilterOperatorLogicFunctionApply({textEL, commandText, setTextEL, showToast, t}: handleFilterOperatorLogicFunctionApplyTypes) {
    const result = filterByUserOperationsLogic({ commandText, textEL, showToast, t})
    setTextEL(result)
}

interface clearOperatorsLogicFiltersTypes {
    setFileText: Dispatch<SetStateAction<textElType[]>>,
    rawFileText: string
    settings: any,
    showToast: (header: string, text: string, type: any, icon: any) => void,
    t: any
}

export function clearOperatorsLogicFilters({ setFileText, rawFileText, settings, showToast, t }: clearOperatorsLogicFiltersTypes) {
    if (!rawFileText) {
        setFileText([])
        return
    }

    const formattedString = FileFormater({ rawText: rawFileText, settings })

    const restoredTextEl: textElType[] = formattedString.split(/\r?\n/).map((content, index) => ({
        lineNumber: index + 1,
        content: content
    }))

    setFileText(restoredTextEl)
    showToast(t('ana.rightSideMenu.operators.toast.clear'), t('ana.rightSideMenu.operators.toast.clearCon'), 'success', Check)
}

interface updateGlobalSettingsStatusFiltersTypes {
    globalSettingsChange: Dispatch<SetStateAction<any>>,
    preStatusSettings: any,
    closeMenuStateChange: Dispatch<SetStateAction<boolean>>
}

//handle changeGlobalSettings filterPhrases.tsx
export function updateGlobalSettingsStatusFilters({globalSettingsChange, preStatusSettings, closeMenuStateChange}:updateGlobalSettingsStatusFiltersTypes) {
    if (!globalSettingsChange || !preStatusSettings) return

    //changing global settings without clear any other settings
    globalSettingsChange((prev:any) => ({
        ...prev,
        filter: {
            ...prev.filter,
            filterStatus: {
                error: preStatusSettings.error,
                warn: preStatusSettings.warn,
                info: preStatusSettings.info,
                success: preStatusSettings.success,
                debug: preStatusSettings.debug,
                time: preStatusSettings.time,
                ip: preStatusSettings.ip
            }
        }
    }))

    closeMenuStateChange(false)//close filter status menu
}

interface updateGlobalSettingsCustomFiltersTypes {
    globalSettingsChange: Dispatch<SetStateAction<any>>,
    preStatusSettings: any,
    closeMenuStateChange: Dispatch<SetStateAction<boolean>>
}

export function updateGlobalSettingsCustomFilters({globalSettingsChange, preStatusSettings, closeMenuStateChange}: updateGlobalSettingsCustomFiltersTypes) {
    if (!globalSettingsChange || !preStatusSettings || !closeMenuStateChange) {
        return
    }

    //changing global settings without clear any other settings
    globalSettingsChange((prev: any) => ({
        ...prev,
        filter: {
            ...prev.filter,
            customFilter: {
                states: {
                    contains: preStatusSettings.states.contains,
                    equals: preStatusSettings.states.equals,
                    starts: preStatusSettings.states.starts,
                    ends: preStatusSettings.states.ends
                },
                values: {
                    contains: preStatusSettings.values.contains,
                    equals: preStatusSettings.values.equals,
                    starts: preStatusSettings.values.starts,
                    ends: preStatusSettings.values.ends
                },
                other: {
                    equalsStrictMatching: preStatusSettings.other.equalsStrictMatching,
                    startsStrictMatching: preStatusSettings.other.startsStrictMatching,
                    endsStrictMatching: preStatusSettings.other.endsStrictMatching
                }
            }
        }
    }))

    closeMenuStateChange(false)//closes tab
}

interface resetFilterLinesTypes {
    rawFile: string,
    setTextEL: Dispatch<SetStateAction<textElType[]>>,
    globalAnalyzeSettings: any,
    changeGlobalAnalyzeSettings: Dispatch<SetStateAction<any>>,
    updatePreSettingsFilterLogsStatuses: Dispatch<SetStateAction<any>>,
    updatePreSettingsFilterCustom: Dispatch<SetStateAction<any>>,
    showToast: (header: string, text: string, type: any, icon: any) => void,
    t: any
}

//clear all filter lines
export function resetFilterLines({rawFile, setTextEL, globalAnalyzeSettings, changeGlobalAnalyzeSettings, updatePreSettingsFilterLogsStatuses, updatePreSettingsFilterCustom, showToast, t}: resetFilterLinesTypes) {
    //reset pre settings
    updatePreSettingsFilterLogsStatuses(() => ({
        error: false,
        warn: false,
        info: false,
        success: false,
        debug: false,
        time: false,
        ip: false
    }))

    //reset pre settings (custom)
    updatePreSettingsFilterCustom(() => ({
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
            startsStrictMatching: false
        }
    }))

    //reset global filter settings
    changeGlobalAnalyzeSettings((prev: any) => ({
        ...prev,
        filter: {
            ...prev.filter,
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
            }
        },
    }))
    showToast(t(`ana.rightSideMenu.filter.toast.clear`), t(`ana.rightSideMenu.filter.toast.clearCon`), 'info', Trash)
}

//handlers for inspector.tsx
interface handleSelectLineByIndexSubmitTypes {
    e: React.SubmitEvent<HTMLFormElement> | null,
    tableSetElement: Dispatch<SetStateAction<number[]>>,
    textEL: textElType[],
    tableElement: number[],
    lineNumberForUpdate: number | null,
    showToast: (header: string, text: string, type: any, icon: any) => void,
    t: any
}
export function handleSelectLineByIndexSubmit({e, tableSetElement, textEL, lineNumberForUpdate, showToast, t}: handleSelectLineByIndexSubmitTypes) {
    //validate with event or number
    if (!e && !lineNumberForUpdate) {
        return
    }
    //EVENT VALIDATE AND APPLY
    if (e) {
        e.preventDefault()
        //gets element
        const formData = new FormData(e.currentTarget)
        const valueElement = String(formData.get('indexInput') ?? '')
        
        //validate trimed without whitespace
        const trimedVal = valueElement.trim()
        if (!trimedVal) {
            return
        }
        
        //is a valid numbers characters string
        const isNumber = /^\d+$/.test(trimedVal)
        if (!isNumber) {
            showToast(t('ana.rightSideMenu.inspector.toast.err'), t('ana.rightSideMenu.inspector.toast.errCon'), 'err', X);
            return
        }

        const numberedValue = Number(trimedVal)//numebred val

        //validate with textEL
        const targetLine = textEL.find(el => el.lineNumber === numberedValue)
        if (!targetLine || targetLine.content.trim() === '') {
            showToast(t('ana.rightSideMenu.inspector.toast.empty'), t('ana.rightSideMenu.inspector.toast.emptyCon'), 'err', X)
            return
        }

        //apply to table and validate doubles
        tableSetElement(prev => {
            if (prev.includes(numberedValue)) return prev;
            return [...prev, numberedValue];
        })

        showToast(t('ana.rightSideMenu.inspector.toast.added'), t('ana.rightSideMenu.inspector.toast.addedCon'), 'success', Plus)
        e.currentTarget.reset()//reset
    }
    //VALIDATING WITHOUT EVENT (e) FOR LOGVIEWER.TSX
    else {
        //validating 
        if (!lineNumberForUpdate) return;

        const numberedVal = Number(lineNumberForUpdate);
        if (numberedVal < 1) {
            showToast(t('ana.rightSideMenu.inspector.toast.empty'), t('ana.rightSideMenu.inspector.toast.emptyCon'), 'err', X)
            return
        }

        //validate with filelines
        const targetLine = textEL.find(el => el.lineNumber === numberedVal)
        if (!targetLine || targetLine.content.trim() === '') {
            showToast(t('ana.rightSideMenu.inspector.toast.err'), t('ana.rightSideMenu.inspector.toast.errCon'), 'err', X);
            return
        }
        
        //apply to table and validate doubles
        tableSetElement(prev => {
            if (prev.includes(numberedVal)) return prev;
            return [...prev, numberedVal];
        })
        showToast(t('ana.rightSideMenu.inspector.toast.added'), t('ana.rightSideMenu.inspector.toast.addedCon'), 'success', Plus)
    }
    return
}

interface handleSelectManyLinesByIndexes {
    e: React.SubmitEvent<HTMLFormElement> | null,
    tableSetElement: Dispatch<SetStateAction<number[]>>,
    fileLines: string[],
    showToast: (header: string, text: string, type: any, icon: any) => void,
    t: any
}

export function handleSelectManyLinesByIndexes({e, tableSetElement, fileLines, showToast, t}: handleSelectManyLinesByIndexes) {
    if (!e || !tableSetElement) return;
    e.preventDefault()

    const formData = new FormData(e.currentTarget);
    const valueElementFROM = String(formData.get('fromInput') ?? '');
    const valueElementTO = String(formData.get('toInput') ?? '');

    //trimed validation
    if (!valueElementFROM.trim() || !valueElementTO.trim()) {
        showToast(t('ana.rightSideMenu.inspector.toast.empty'), t('ana.rightSideMenu.inspector.toast.emptyCon'), 'err', X)
        return
    };

    //validate string numbers
    const isValidNumberStringRegex = /^\d+$/;
    const isValidFROM = isValidNumberStringRegex.test(valueElementFROM.trim());
    const isValidTO = isValidNumberStringRegex.test(valueElementTO.trim());
    if (!isValidFROM || !isValidTO) {
        showToast(t('ana.rightSideMenu.inspector.toast.err'), t('ana.rightSideMenu.inspector.toast.errCon'), 'err', X);
        return
    };

    const numberedValueFROM = Number(valueElementFROM.trim());
    const numberedValueTO = Number(valueElementTO.trim());

    if (numberedValueFROM >= numberedValueTO) {
        showToast(t('ana.rightSideMenu.inspector.toast.err'), t('ana.rightSideMenu.inspector.toast.errCon'), 'err', X);
        return
    }

    let selectedIndexes = [numberedValueFROM]
    for (let i = numberedValueFROM; i < numberedValueTO; i++) {
        selectedIndexes.push(i + 1);
    }
    const filteredIndexes = selectedIndexes.filter(i => {
        const line = fileLines[i - 1]

        return line !== undefined && line.trim() !== ''
    })

    if (filteredIndexes.length > 0) {
        tableSetElement(prev => {
            const nextState = [...prev];
            filteredIndexes.forEach(i => {
                if (!nextState.includes(i)) {
                    nextState.push(i)
                }
            })
            return nextState
        });
    }
    
    showToast(t('ana.rightSideMenu.inspector.toast.addedMany'), t('ana.rightSideMenu.inspector.toast.addedManyCon'), 'success', Plus)
    e.currentTarget.reset()
}

interface handleDeleteLineByIndex {
    tableElement: number[],
    tableSetElement: Dispatch<SetStateAction<number[]>>,
    lineIndex: number
}
export function handleDeleteLineByIndex({ tableElement, tableSetElement, lineIndex }: handleDeleteLineByIndex) {
    //filter only to remove one
    const filtered = tableElement.filter(element => {
        return element !== lineIndex
    })
    tableSetElement(filtered)//update table
}

//AI request handler for inspector
interface handleFetchToServerEndpointTypes {
    selectedIndexes: number[],
    language: string,
    fileText: string[]
}
export async function handleFetchToServerEndpoint({ selectedIndexes, language, fileText }: handleFetchToServerEndpointTypes) {
    if (!selectedIndexes || !language || !fileText) return;

    let selectedPhrasesText = selectedIndexes
    .map(index => fileText[index -1])
    .filter(phrase => phrase !== undefined);

    const withoutHTMLTag = selectedPhrasesText.map(el => el.replace(/<\/?span\b[^>]*>/gi, ''))

    if (withoutHTMLTag.length === 0) return;
    
    const promptToSend = withoutHTMLTag.join('\n');

    //fetching
    try {
        const serverAddress = 'https://visuallog-backend.onrender.com';//HERE! You must change it to your backend server adress!!!
        const response = await fetch(serverAddress + '/api/analyzeAI', {
            method: "POST",
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                prompt: promptToSend,
                lang: language
            })
        });

        if (!response.ok) {
            throw new Error(`Server error: ${response.status}`);
        }
        const data = await response.json();

        return data.answer;//returns AI answer
    }
    catch (err) {
        console.error(`Sending data error to AI: `, err);
        return null;
    }
}