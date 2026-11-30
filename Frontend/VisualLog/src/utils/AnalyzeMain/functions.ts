import { Check, Plus, Regex, Trash, Vault, X } from "lucide-react"
import { useReducer, useState, type Dispatch, type SetStateAction } from "react"
import type { PinnedLinesInterface, textElType } from "../../components/Analyze/AnalyzeMain"
import { useToast } from "../../components/Others/Toast"
import { useLanguage } from "../../locales/TranslationContext"

//second step functions read file (promise)
interface readFileProps {
    fileState: File | null,
}
export function readFile ({fileState}: readFileProps): Promise<string> {
    return new Promise((resolve, reject) => {
        if (!fileState) {
            reject()
            return
        }
        const reader = new FileReader//reader
        reader.onload = () => {resolve(String(reader.result))}//when reader loaded setFileText
        reader.onerror = () => {reject(new Error('ana.errors.readerError'))}//reader throw error
        reader.readAsText(fileState)//read file state
    })
}

interface linesReaderProps {
    rawText: string
}
export function linesReader ({rawText}: linesReaderProps): Promise<string> {
    return new Promise((resolve, reject) => {
        if (!rawText) {
            reject()
            return
        }
        const lines = rawText.split(/\r?\n/)//splits in lines (on windows and linux regex)
        const numbersOfLines = Array.from({ length: lines.length }, (_, i) => i + 1).join('\n')//index for lines (numbers)
        resolve(numbersOfLines)
    })
}

interface FileFormaterProps {
    rawText: string,
    settings: any
}

export function FileFormater ({rawText, settings}: FileFormaterProps) {
    const SEARCHPARAMS = [
        //errors search params
        {param: 'error', color: 'red'},
        {param: 'err', color: 'red'},

        //warn search params
        {param: 'warning', color: 'orange'},
        {param: 'warn', color: 'orange'},

        //info search params
        {param: 'info', color: 'blue'},
        {param: 'information', color: 'blue'},

        //success search params
        {param: 'success', color: 'green'},

        //debug search params
        {param: 'debug', color: 'purple'}
    ]

    //-----format selected words------
    const removeRegExp = (string: string) => string.replace(/[.*+?^\${}()|[\]\\]/g, '\\\\$&')//removes (), [], {}...
    const sortedParams = [...SEARCHPARAMS].sort((a,b) => b.param.length - a.param.length)//sorting params

    const pattern = sortedParams.flatMap(p => {
        const pharamsSettings = settings.selectPharams//user settings
        //applying and filter only user settigns (booleans)
        switch (p.color) {
            case 'red':
                //user settings filters
                if (!pharamsSettings.visibleError) return []//returns nothing
                break
            case 'orange':
                if (!pharamsSettings.visibleWarn) return []
                break
            case 'blue':
                if (!pharamsSettings.visibleInfo) return []
                break
            case 'green':
                if (!pharamsSettings.visibleSuccess) return []
                break
            case 'purple':
                if (!pharamsSettings.visibleDebug) return []
                break
        }

        return [removeRegExp(p.param)]
    }).join('|')
    const finalPattern = pattern || '\$^'

    const regex = new RegExp(`(?<=^|[^a-z0-9])(${finalPattern})(?=$|[^a-z0-9])`, 'gi')

    let htmlOutPut = rawText.replace(regex, (pharams) => {
        const foundedParam = SEARCHPARAMS.find(
            p => p.param.toLowerCase() === pharams.toLowerCase()
        )
        
        const colors = pharams ? foundedParam?.color : 'inherit'
        return `<span style="color: ${colors}; font-weight: bold;">${pharams}</span>`
    })

    //-----format timestamp-----
    if (settings.selectPharams.visibleDATES) { 
        const timestampRegex = /\b\d{4}[-/.]\d{2}[-/.]\d{2}([ T]\d{2}:\d{2}:\d{2}(?:\.\d{3,6})?(?:Z|[+-]\d{2}:?\d{2})?)?\b/g

        //replace and apply
        htmlOutPut = htmlOutPut.replace(timestampRegex, (timestamp) => {
            return `<span style="color: gray; font-weight: bold;">${timestamp}</span>`
        })
    }

    //-----format IPs---------
    if (settings.selectPharams?.visibleIPs) {
        const IPv4Regex = /\b(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\b/g
        const IPv6Regex = /(?:[0-9a-fA-F]{1,4}:){1,7}[0-9a-fA-F]{1,4}|(?:[0-9a-fA-F]{1,4}:){1,7}:|:(?::[0-9a-fA-F]{1,4}){1,7}|::/g

        const dualRegex = new RegExp(`${IPv4Regex.source}|${IPv6Regex.source}`, 'g')//connect 2 regex to one big regex

        //replace and apply the formats into a raw text
        htmlOutPut = htmlOutPut.replace(dualRegex, (IP) => {
            return `<span style="color: gray; font-weight: bold;">${IP}</span>`
        })
    }

    //-----format Custom-------
    if (settings.selectPharams?.customPharams?.some((element: any) => element.phrase)) {
        const userPatterns = settings.selectPharams.customPharams.map((element: any) => ({
            phrase: element.phrase,
            color: element.color
        }))
        if (!userPatterns) return htmlOutPut

        const escapedUserPatterns = userPatterns.map((pattern: any) => 
            pattern.phrase.replace(/[-\/\\^\$*+?.()|[\]{}]/g, '\\$&')
        )
        const formatedUserPatterns = escapedUserPatterns.join('|')

        const userRegex = new RegExp(`(?<=^|[^a-z0-9])(${formatedUserPatterns})(?=$|[^a-z0-9])`, 'gi')

        htmlOutPut = htmlOutPut.replace(userRegex, (userWord) => {
            const foundedUserPharam = userPatterns.find(
                (p:any) => p.phrase.toLowerCase() === userWord.toLowerCase()
            )
            const foundedUserPharamColorHEX = foundedUserPharam?.color || 'white'

            return `<span style="color: ${foundedUserPharamColorHEX}; font-weight: bold;">${userWord}</span>`
        })
    }

    return htmlOutPut
}

interface calculateQuickStatsTypes {
    settings: any,
    rawTextFile: string
}

export function calculateQuickStats({settings, rawTextFile}: calculateQuickStatsTypes) {
    if (!settings || !rawTextFile) return null

    //function for regex (err, warn, error, info, success e.g.)
    const createTypeRegex = (phrases: any) => {
        const joinedPhrases = phrases.join('|')

        return new RegExp(`(?<=^|[^a-z0-9])(${joinedPhrases})(?=$|[^a-z0-9])`, 'gi')
    }

    //elements regexs
    const IPv4Regex = /\b(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\b/g
    const IPv6Regex = /\b([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}\b|\b([0-9a-fA-F]{1,4}:){1,7}:\b|\b([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}\b|\b([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}\b|\b([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}\b|\b([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}\b|\b([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}\b|\b[0-9a-fA-F]{1,4}:(:[0-9a-fA-F]{1,4}){1,6}\b|:\b(:[0-9a-fA-F]{1,4}){1,7}\b|::/g
    const timestampRegex = /\b\d{4}[-/.]\d{2}[-/.]\d{2}([ T]\d{2}:\d{2}:\d{2}(?:\.\d{3,6})?(?:Z|[+-]\d{2}:?\d{2})?)?\b/g

    const errorRegex = createTypeRegex(['error', 'err'])
    const warnRegex = createTypeRegex(['warn', 'warning'])
    const infoRegex = createTypeRegex(['info', 'information'])
    const successRegex = createTypeRegex(['success'])
    const debugRegex = createTypeRegex(['debug', 'log'])

    const matchedIpv4 = (rawTextFile.match(IPv4Regex) || [])?.length
    const matchedIpv6 = (rawTextFile.match(IPv6Regex) || [])?.length

    //object with calculated data
    const calculateData = {
        error: (rawTextFile.match(errorRegex) || []).length,
        warn: (rawTextFile.match(warnRegex) || []).length,
        info: (rawTextFile.match(infoRegex) || []).length,
        success: (rawTextFile.match(successRegex) || []).length,
        debug: (rawTextFile.match(debugRegex) || []).length,
        ips: matchedIpv4 + matchedIpv6,
        dates: (rawTextFile.match(timestampRegex) || []).length,
    }

    return calculateData
}

interface removeUserPhraseTypes {
    phraseText: string,
    updateSettingsFunction: Dispatch<SetStateAction<any>>,
    settings: any,
    showToast: (header: string, text: string, type: any, icon: any) => void,
    t: (path: string, variables?: Record<string, string | number> | undefined) => string
}

export function removeUserPhrase({phraseText, settings, updateSettingsFunction, showToast, t}: removeUserPhraseTypes) {
    if (!phraseText || !updateSettingsFunction) return

    const customPhrases = settings.selectPharams.customPharams//path to custom user pharams in object
    const foundedPhraseName = customPhrases.find((el:any) => el.phrase.toLowerCase() === phraseText.toLowerCase())//search for a phrase to delete

    //update in global settings
    if (foundedPhraseName) {
        updateSettingsFunction((prev:any) => ({
            ...prev,
            selectPharams: {
                ...prev.selectPharams,
                customPharams: prev.selectPharams.customPharams.filter(
                    (p:any) => p.phrase.toLowerCase() !== phraseText.toLowerCase()
                )
            }
        }))
    }
    showToast(t('ana.rightSideMenu.select.toast.remove'), t('ana.rightSideMenu.select.toast.removeCon'), 'info', Trash)
}

interface filterByUserOperationsLogicTypes {
    commandText: string,
    textEL: textElType[],
    showToast: (header: string, text: string, type: any, icon: any) => void,
    t: any
}

export function filterByUserOperationsLogic({commandText, textEL, showToast, t}: filterByUserOperationsLogicTypes) {
    const rawText = textEL?.map(el => el.content).join('\n')
    if (!commandText || !rawText) return []
    if (!commandText.trim() || !rawText.trim()) return []

    const tokens = (commandText.match(/"[^"\\]*(?:\\.[^"\\]*)*"|'[^'\\]*(?:\\.[^'\\]*)*'|[^\s]+/gs) || []).filter(Boolean)//splits to each word

    let i = 0// 1 i = one word
    let formatedToJS:string = ''//formated to js code

    while (i < tokens.length) {
        const token = tokens[i]//one word

        //main operators
        if (token === 'AND' || token === 'OR' || token === 'NOT') {
            switch (token) {
                case 'AND':
                    formatedToJS += ' && '
                    break
                case 'OR':
                    formatedToJS += ' || '
                    break
                case 'NOT':
                    if (tokens[i + 1] === 'line') {
                        const phraseOperator = tokens[i + 2]//INCLUDES EQUALS E.G.
                        let value = tokens[i + 3]
                        if (phraseOperator && value !== undefined) {
                            if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
                                value = value.slice(1, -1)
                            }
                            switch (phraseOperator) {
                                case 'CONTAINS':
                                    formatedToJS += ` !line.includes(${JSON.stringify(value)}) `
                                    break
                                case 'EQUALS':
                                    formatedToJS += ` line.trim() !== ${JSON.stringify(value)} `
                                    break
                                case 'STARTS_WITH':
                                    formatedToJS += ` !line.startsWith(${JSON.stringify(value)}) `
                                    break
                                case 'ENDS_WITH':
                                    formatedToJS += ` !line.trim().endsWith(${JSON.stringify(value)}) `
                                    break
                                default:
                                    formatedToJS += ` false `
                                    break
                            }
                            i += 4//jump over 4 tokens
                            continue
                        }
                    }
                    else {
                        i++
                        continue
                    }
                    break
            }
            i++//next word
            continue
        }
        //line and it phrase operator
        else if (token === 'line') {
            const phraseOperator = tokens[i + 1]//phrase operator (next word)
            let value = tokens[i + 2]
            if (value && ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'")))) {
                value = value.slice(1, -1)
            }//value (next to phrase operator word)

            if (!phraseOperator || value === undefined) {
                i++
                continue
            }

            switch (phraseOperator) {
                case 'CONTAINS':
                    formatedToJS += ` line.includes(${JSON.stringify(value)}) `
                    break
                case 'EQUALS':
                    formatedToJS += ` line.trim() === ${JSON.stringify(value)} `
                    break
                case 'STARTS_WITH':
                    formatedToJS += ` line.startsWith(${JSON.stringify(value)}) `
                    break
                case 'ENDS_WITH':
                    formatedToJS += ` line.trim().endsWith(${JSON.stringify(value)}) `
                    break
                default:
                    i++
                    continue
            }

            i += 3//jump over phrase operator and value
        }
        else {
            i++//next word (token)
        }
    }
    //JS formated command filters
    try {

        let finalJS = formatedToJS.trim();
        console.log(finalJS)

        const checkLine = new Function('line', `return ${finalJS.trim() || 'false'}`)//dynamic function
        const newTextEL = textEL.filter(item => checkLine(item.content))
        showToast(t('ana.rightSideMenu.operators.toast.success'), t('ana.rightSideMenu.operators.toast.successCon'), 'success', Check)
        return newTextEL
    }
    catch (err) {
        console.error('ERROR HAS OCCURED: ' + err)
        showToast(t('ana.rightSideMenu.operators.toast.error'), t('ana.rightSideMenu.operators.toast.errorCon'), 'error', X)
        return []
    }
}

//filter lines function (filter by statuses)

interface filterLinesByStatuses {
    globalSettings: any,
    textEL: textElType[],
}

/* 
    This function is used for filter lines
    by statuses for filter component.
    It uses the textEL and it set state function
    to update it.
*/
export function filterLinesByStatuses({globalSettings, textEL}: filterLinesByStatuses) {
    if (!globalSettings) {
        return []
    }

    const filterLinesSettingsStatuses = globalSettings.filter.filterStatus

    //only filter user settings
    const IPv4Regex = /\b(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\b/g
    const IPv6Regex = /\b([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}\b|\b([0-9a-fA-F]{1,4}:){1,7}:\b|\b([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}\b|\b([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}\b|\b([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}\b|\b([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}\b|\b([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}\b|\b[0-9a-fA-F]{1,4}:(:[0-9a-fA-F]{1,4}){1,6}\b|:\b(:[0-9a-fA-F]{1,4}){1,7}\b|::/g
    const timestampRegex = /\b\d{4}[-/.]\d{2}[-/.]\d{2}([ T]\d{2}:\d{2}:\d{2}(?:\.\d{3,6})?(?:Z|[+-]\d{2}:?\d{2})?)?\b/g
    const IPRegex = new RegExp(`${IPv4Regex.source}|${IPv6Regex.source}`)
    const userSelectedFilters = []
    const filterMap = {
        error: ['err', 'error'],
        warn: ['warn', 'warning'],
        info: ['info', 'information'],
        success: ['success'],
        debug: ['debug', 'log'],
        ip: [IPRegex],
        time: [timestampRegex]
    }

    //it push the user selected keys to filter with it
    for (const [key, value] of Object.entries(filterMap)) {
        if (filterLinesSettingsStatuses[key]) {
            userSelectedFilters.push(value)
        }
    }

    //filtering
    const flated = userSelectedFilters.flat()
    const filtered = textEL.filter(el => {
        if (globalSettings.filter.hideShowState === true) {
            return flated.some(word => {
                const isPattern = word === IPRegex || word === timestampRegex
                const finalPattern = isPattern ? word : `(?<=^|[^a-z0-9])(${word})(?=$|[^a-z0-9])`
                const regex = new RegExp(finalPattern, 'i')
                    return regex.test(el.content)//show only filtered
            })
        }
        else {
            return flated.every(word => {
                const isPattern = word === IPRegex || word === timestampRegex
                const finalPattern = isPattern ? word : `(?<=^|[^a-z0-9])(${word})(?=$|[^a-z0-9])`
                const regex = new RegExp(finalPattern, 'i')
                return !(regex.test(el.content))
            })
        }
    })

    return filtered
}

interface filterLinesByCustomPhrase {
    globalSettings: any,
    textEL: textElType[],}

/* 
    This function is used for filter lines
    by user custom phrases for filter component.
    It uses the textEL and it set state function
    to update it. (Like the function on up)
*/
export function filterLinesByCustomPhrase({globalSettings, textEL}: filterLinesByCustomPhrase) {
    if (!globalSettings) {
        return []
    }

    const statesFilters = globalSettings.filter.customFilter.states
    const valuesFilters = globalSettings.filter.customFilter.values

    const isSomeTrue = Object.values(statesFilters).some(val => val === true)
    const isShowMode = globalSettings.filter.hideShowState === true
    if (!isSomeTrue) {
        return isShowMode ? [] : textEL
    }

    const finalLines = textEL.filter(el => {
        const matchResults: boolean[] = [];

        // 1. CONTAINS
        if (statesFilters.contains && valuesFilters.contains) {
            const splitedValuesContains = valuesFilters.contains.split(/\s*\|\|\|\s*/);
            const cleanedValuesSplited = splitedValuesContains.filter((val: any) => val.trim() !== '');
            if (cleanedValuesSplited.length > 0) {
                matchResults.push(cleanedValuesSplited.some((value: any) => {
                    const regex = new RegExp(`(?<=^|[^a-z0-9])(${value})(?=$|[^a-z0-9])`);
                    return regex.test(el.content);
                }));
            }
        }

        // 2. EQUALS
        if (statesFilters.equals && valuesFilters.equals) {
            const splitedValuesEquals = valuesFilters.equals.split(/\s*\|\|\|\s*/);
            const cleanedSplitedValues = splitedValuesEquals.filter((val: any) => val.trim() !== '');
            if (cleanedSplitedValues.length > 0) {
                matchResults.push(cleanedSplitedValues.some((value: any) => {
                    if (!globalSettings.filter.customFilter.other.equalsStrictMatching) {
                        return el.content.replace(/\s+/g, '').toLowerCase() === value.replace(/\s+/g, '').toLowerCase();
                    } else {
                        return el.content === value;
                    }
                }));
            }
        }

        // 3. STARTS
        if (statesFilters.starts && valuesFilters.starts) {
            const splitedValuesStarts = valuesFilters.starts.split(/\s*\|\|\|\s*/);
            const cleanedSplitValues = splitedValuesStarts.filter((val: any) => val.trim() !== '');
            if (cleanedSplitValues.length > 0) {
                matchResults.push(cleanedSplitValues.some((value: any) => {
                    if (!globalSettings.filter.customFilter.other.startsStrictMatching) {
                        const cleanedLine = el.content.replace(/\s+/g, '').toLowerCase();
                        const cleanedValue = value.replace(/\s+/g, '').toLowerCase();
                        return cleanedLine.startsWith(cleanedValue);
                    } else {
                        return el.content.startsWith(value);
                    }
                }));
            }
        }

        // 4. ENDS
        if (statesFilters.ends && valuesFilters.ends) {
            const splitedValuesEnds = valuesFilters.ends.split(/\s*\|\|\|\s*/);
            const cleanedSplitValues = splitedValuesEnds.filter((val: any) => val.trim() !== '');
            if (cleanedSplitValues.length > 0) {
                matchResults.push(cleanedSplitValues.some((value: any) => {
                    if (!globalSettings.filter.customFilter.other.endsStrictMatching) {
                        const cleanedLine = el.content.replace(/\s+/g, '').toLowerCase();
                        const cleanedValue = value.replace(/\s+/g, '').toLowerCase()
                        return cleanedLine.endsWith(cleanedValue)
                    }
                    else {
                        return el.content.endsWith(value)
                    }
                }));
            }
        }

        if (matchResults.length === 0) return true;

        if (isShowMode) {
            return matchResults.some(result => result === true);
        } else {
            return !matchResults.some(result => result === true);
        }
    });
    return finalLines
}

//function thats gets user to google AI when AI doesnt work (inspector.tsx and logViewer.tsx)
interface analizeWithGoogleAI {
    fileLines: string[],
    selectedIndexes: number[],
    language: string
}
export function analizeWithGoogleAI({fileLines, selectedIndexes, language}: analizeWithGoogleAI) {
    if (!fileLines || !selectedIndexes) return;

    //selected lines for analyze
    const selectedLines = selectedIndexes
    .map(i => fileLines[i - 1])
    .filter(phrase => phrase !== undefined);

    const cleanedHTMLTag = selectedLines.map(el => el.replace(/<\/?span\b[^>]*>/gi, ''))

    if (cleanedHTMLTag.length === 0) return;

    //prompt set
    let prompt: string = '';
    const logsText = cleanedHTMLTag.join('\n');

    if (language === 'pl') {
        prompt = `Przeanalizuj podane linie logów:\n${logsText}`;
    }
    else {
        prompt = `Analize these logs lines:\n${logsText}`;
    }

    const googleURL = "https://google.com/search?q=" + encodeURIComponent(prompt) + '&udm=50';//google url + encoded
    console.log(googleURL)

    window.open(googleURL, '_blank');//opens google website
}
//this function translate user regex and apply it to a lines
interface translateUserRegex {
    userRegex: string,
    fileRawText: string,
    textEL: textElType[],
    showToast: (header: string, text: string, type: any, icon: any) => void,
    t: any
}
export function translateUserRegex({userRegex, fileRawText, textEL, showToast, t}: translateUserRegex) {
    //returning if no regex value or fileRawText
    if (!userRegex.trim() || !fileRawText) {
        showToast(t('ana.rightSideMenu.regex.toast.failed'), t('ana.rightSideMenu.regex.toast.failedCon'), 'err', X)
        return [];
    }

    try {
        //convers user regex string to regex
        const regex = new RegExp(userRegex.replace(/\s+/g, ' ').trim());

        //filter with regex
        const filteredWithRegex = textEL.filter((line) => {
            return regex.test(line.content);
        })
        
        //returns
        showToast(t('ana.rightSideMenu.regex.toast.filtered'), t('ana.rightSideMenu.regex.toast.filteredCon'), 'success', Check)
        return filteredWithRegex
    }
    catch (err) {
        //when error has occured
        showToast(t('ana.rightSideMenu.regex.toast.failed'), t('ana.rightSideMenu.regex.toast.failedCon'), 'err', X)
        console.error('Failed to translate regex!');
        return []
    }
}

//function for IncidentAnalizer.tsx (summary)
interface calculateSummaryProps {
    pinnedLines: PinnedLinesInterface[],
    userSummaries: { name: string, regex: string, caseSens: boolean }[],
}
interface detectedArtifacts {
    id: number,
    content: string,
    type: string
}
export function calculateSummary({ pinnedLines, userSummaries }: calculateSummaryProps) {  
    const results: detectedArtifacts[] = [];

    if (!pinnedLines) return results;

    //it changes ...{name: ""} to ...{type: ""}
    const userFormatedPatterns = userSummaries.map(({ name, ...other }) => ({
        type: name,
        ...other
    }));

    const regexPatterns: {type: string, regex: RegExp}[] = [
        { type: "ipv4", regex: /\b(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\b/g },
        { type: "ipv6", regex: /\b(?:[a-fA-F0-9]{1,4}:){7}[a-fA-F0-9]{1,4}\b|\b(?:[a-fA-F0-9]{1,4}:){1,7}:\b|\b::(?:[a-fA-F0-9]{1,4}:){0,6}[a-fA-F0-9]{1,4}\b/g },
        { type: "mac", regex: /\b(?:[0-9A-Fa-f]{2}[:-]){5}(?:[0-9A-Fa-f]{2})\b/g },
        { type: "emailUser", regex: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}|\b(?:user|username|login|usr|account)\s*[=:]\s*["']?([a-zA-Z0-9._-]{2,64})["']?\b/gi },
        { type: "httpEndpoint", regex: /\b((?:GET|POST|PUT|DELETE|PATCH|HEAD|OPTIONS)\s+\/[^\s?"']*)/g },
        { type: "httpError", regex: /(?:^|\s|"|status[=:\s]+)([45][0-9]{2})(?:\s|"|$|,)/gi },
        { type: "secret", regex: /\b(?:eyJ[A-Za-z0-9_-]{10,}\.eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}|Bearer\s+[A-Za-z0-9._-]{20,})\b/g },
        { type: "linuxMacFiles", regex: /(?:^|\s)(\/(?:var|etc|home|usr|opt|tmp|root|bin|sbin|dev|proc|sys|mnt|media|srv|boot)\/[a-zA-Z0-9._\/-]+)/g },
        { type: "windowsFiles", regex: /\b[a-zA-Z]:\\(?:[^\\/:*?"<>|\r\n]+\\)*[^\\/:*?"<>|\r\n]*/g },
        { type: "timestamp", regex: /\b\d{4}[-/.]\d{2}[-/.]\d{2}([ T]\d{2}:\d{2}:\d{2}(?:\.\d{3,6})?(?:Z|[+-]\d{2}:?\d{2})?)?\b/g },
        { type: "status", regex: /(?<=^|[^a-z0-9])(error|err|info|information|success|debug)(?=$|[^a-z0-9])/gi }
    ];

    console.log(userSummaries.map(el => el.caseSens))
    const connectedTable = [
        ...regexPatterns,
        ...(userFormatedPatterns ?? []).flatMap(({ type, regex, caseSens }) => {
            try {
                return [{ type, regex: new RegExp(regex, `g${!caseSens ? 'i' : ''}`)}]
            }
            catch {
                return []
            }
        })
    ]

    for (const item of pinnedLines) {
        for (const pattern of connectedTable) {
            const matches = item.line.matchAll(pattern.regex);

            for (const match of matches) {
                const extractedValue = match[1] ?? match[0];

                if (extractedValue) {
                    results.push({
                        id: item.index,
                        content: extractedValue,
                        type: pattern.type === 'ipv4' || pattern.type === 'ipv6'
                            ? 'ip'
                            : pattern.type
                    });
                }
            }
        }
    }
    
    return results
}

interface filterArtifactsProps {
    detectedArtifacts: any[] | undefined,
    userWhitelist: {phrases: string[] | null}
}
/**
 * This function ignore (delete) the users
 * whitelisted phares in detectedArtifacts
 * and returns filtered artifacts
 * @param props.detectedArtifacts - Detected artifacts by calculateSummary function (id, content and type)
 * @param props.userWhitelist - User whitelist pharams and indexes
 * @param var.filtered - filtered user whitelists phares
 * @param var.whitelistedContents - artifacts contents that are in userWhitelist
 * @returns filtered detectedArtifacts object {id, content, type}[]
*/
export function filterArtifacts({ detectedArtifacts, userWhitelist }: filterArtifactsProps) {
    if (!detectedArtifacts || !userWhitelist) return;

    //it filters the pharams to return it (ignore whitelisted)
    const filtered = detectedArtifacts.filter(line => {
        //whitelisted lines and indexes
        const whitelistedContents = userWhitelist.phrases?.includes(line.content);
        
        //returns ONLY phrases that aren't in userWhitelist
        return !whitelistedContents;
    })

    //returns filtered artifacts
    return filtered
}

interface addOwnSummaryProps {
    summaries: { name: string, regex: string, caseSens: boolean}[],
    newSummaryEL: { name: string, regex: string, caseSens: boolean },
    showState: (header: string, content: string, type: any, icon: any) => void,
    t: any
}
/**
 * This function adds to the table
 * user summary elements with regex and
 * summary name and returns new table
 * @returns New table with added summary element
 * @param props.summaries - All added before user summary elements in table
 * @param props.newSummaryEL - New summary data with it name and regex filter
 * @param newSummaryTable - Table with fresh new added summary
*/
export function addOwnSummary({ summaries, newSummaryEL, showState, t}: addOwnSummaryProps) {
    if (!newSummaryEL) return summaries

    //if exitsts a object with this same name return
    if (summaries.map(s => s.name).includes(newSummaryEL.name)) return summaries
    
    showState(t('ana.rightSideMenu.incident.toast.addSum'), t('ana.rightSideMenu.incident.toast.addSumCon'), 'success', Plus)
    //it push the summary to summaries table to display and use it and return it
    return [
        ...summaries,
        {
            name: newSummaryEL.name,
            regex: newSummaryEL.regex,
            caseSens: newSummaryEL.caseSens
        }
    ]
}

interface exportIncidentsProps {
    artifacts: any[]
    exportType: 'TXT' | 'MD' | 'HTML',
    lang: string
}

/**
 * This function exports incidents
 * into a html, txt or md file
 * @returns - Nothing
*/
export function exportIncidents({ artifacts, exportType, lang }: exportIncidentsProps) {
    if (!artifacts) return
    console.log(artifacts)

    let text;
    if (exportType === 'TXT') {
        text = artifacts.map(el => {
            if (lang === 'pl') {
                return `typ_incydentu: ${el.type}, tekst: ${el.content} (znaleziono ${el.count} razy)`
            }
            else {
                return `incident_type: ${el.type}, text: ${el.content} (founded ${el.count} times)`
            }
        }).join('\n')
    }
    else if (exportType === 'HTML') {
        const elements = artifacts.map(el => {
            if (lang === 'pl') {
                return `
                <div style="display: flex; flex-direction: column;">
                    <p style="margin: 0;">Typ incydentu: <span style="font-weight: bold;">${el.type}</span></p>
                    <p style="margin: 0;">tekst: <span style="font-weight: bold;">${el.content}</span></p>
                    <p style="margin: 0;">Znaleziono: <span style="font-weight: bold;">${el.count}</span> razy.</p>
                </div>
            `;
            } else {
                return `
                <div style="display: flex; flex-direction: column;">
                    <p style="margin: 0;">Incident type: <span style="font-weight: bold;">${el.type}</span></p>
                    <p style="margin: 0;">text: <span style="font-weight: bold;">${el.content}</span></p>
                    <p style="margin: 0;">Found: <span style="font-weight: bold;">${el.count}</span> times.</p>
                </div>
            `;
            }
        }).join('');

        text = `<!DOCTYPE html>
        <html lang="${lang === 'pl' ? 'pl' : 'en'}">
        <head>
            <meta charset="UTF-8">
            <title>${lang === 'pl' ? 'Incydenty' : 'Incidents'}</title>
        </head>
        <body style="display: flex; flex-direction: column; gap: 8px;">
            ${elements}
        </body>
        </html>`;
    }
    else {
        const title = lang === 'pl' ? '# Incydenty\n\n' : '# Incidents\n\n'
        const elements = artifacts.map((el, index) => {
            if (lang === 'pl') {
                return `### Incydent ${index + 1}\n- Typ incydentu: **${el.type}**\n- Tekst: **${el.content}**\n- Znaleziono: **${el.count}** razy.`
            }
            else {
                return `### Incident ${index + 1}\n- Incident type: **${el.type}**\n- Text: **${el.content}**\n- Founded **${el.count}** times`
            }
        }).join('\n\n')
        text = title + elements
    }

    if (text) {
        const blob = new Blob([text], { type: `${exportType === 'HTML' ? 'text/html' : exportType === 'TXT' ? 'text/plain' : 'text/markdown'};charset=utf-8` })
        const url = URL.createObjectURL(blob)

        const link = document.createElement('a')
        link.href = url
        link.download = `incidents.${exportType === 'HTML' ? '.html' : exportType === 'TXT' ? '.txt' : '.md'}`
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
        URL.revokeObjectURL(url)
    }
}
interface exportFileProps {
    textEL: textElType[],
    settingsExport: {
        fileType: string,
        fileName: string,
        fileLines: 'from 1' | 'original'
    },
    lang: string
}
/**
 * This function exports file
 * in five formats, it accords
 * to user filters settings and file
 * type.
 * @param textEL - text element with lines and text
 * @param settingsExport - export settings (has a selected file type and name)
 * @param lang - app language
 * @returns - Nothing
*/
export function exportFile({ textEL, settingsExport, lang }: exportFileProps) {
    if (!textEL || !settingsExport) return;

    const format = settingsExport.fileType;
    const fileLines = settingsExport.fileLines;
    const name = settingsExport.fileName;
    if (!format || !fileLines || !name) return

    let text: string = '';
    const contents = textEL.map(el => el.content);
    if (format === 'txt') {
        if (fileLines === 'from 1') {
            text = contents.map((content, index) => {
                return `${index + 1}. ${content}`
            }).join('\n').replace(/<\/?span\b[^>]*>/g, '');
        }
        else {
            text = textEL.map(el => {
                return `${el.lineNumber}. ${el.content}`
            }).join('\n').replace(/<\/?span\b[^>]*>/g, '');
        }
    }
    else if (format === 'html') {
        if (fileLines === 'from 1') {
            text = contents.map((content, index) => {
                return `<p><span style="font-weight: bold;">${index + 1}. </span>${content}</p>`
            }).join('\n')
        }
        else {
            text = textEL.map(el => {
                return `<p><span style="font-weight: bold;">${el.lineNumber}. </span>${el.content}</p>`
            }).join('\n')
        }
    }
    else if (format === 'md') {
        if (fileLines === 'from 1') {
            text = contents.map((content, index) => {
                return `*${index + 1}.* ${content}\n`
            }).join('\n').replace(/<\/?span\b[^>]*>/g, '')
        }
        else {
            text = textEL.map(el => {
                return `*${el.lineNumber}.* ${el.content}\n`
            }).join('\n').replace(/<\/?span\b[^>]*>/g, '')
        }
    }
    else if (format === 'json') {
        if (fileLines === 'from 1') {
            const objects = contents.map((content, index) => ({
                content: content.replace(/<\/?span\b[^>]*>/g, ''),
                index: index + 1
            }))
            const stringifed = JSON.stringify(objects, null, 2)
            text = stringifed
        }
        else {
            const withoutSpans = textEL.map(({lineNumber, content}) => ({
                lineNumber: lineNumber,
                content: content.replace(/<\/?span\b[^>]*>/g, '')
            }))
            const stringifed = JSON.stringify(withoutSpans, null, 2)
            text = stringifed
        }
    }
    else if (format === 'csv') {
        let header: string;
        if (lang === 'pl') {
            header = 'Linia,Zawartość'
        }
        else {
            header = `Line,Content`
        }
        if (fileLines === 'from 1') {
            const preText = contents.map((content, index) => {
                const cleared = `"${String(content).replace(/"/g, '""').replace(/<\/?span\b[^>]*>/g, '')}"`
                return `${index + 1},${cleared}`
            })
            const ufeff = "\uFEFF" + [header, ...preText].join('\n')
            text = ufeff
        }
        else {
            const preText = textEL.map(el => {
                const cleared = `"${String(el.content).replace(/"/g, '""').replace(/<\/?span\b[^>]*>/g, '')}"`
                return `${el.lineNumber}, ${cleared}`
            })
            const ufeff = "\uFEFF" + [header, ...preText].join('\n')
            text = ufeff
        }
    }
    /*
       Create a blob element and download
       the full file format text, also 
       create the full documents with headers
       html tags e.g., at the last use the user filename
       to save the exported logs file.
    */
    if (format === 'html') {
        const elementsText = text
        text = `
            <!DOCTYPE html>
            <html lang="${lang === 'pl' ? 'pl' : 'en'}">
                <head>
                    <meta charset="UTF-8" />
                    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                    <title>${lang === 'pl' ? `Plik logów: ${name}` : `Logs file: ${name}`}</title>
                </head>
                <body>
                    ${elementsText}
                </body>
            </html>
        `
    }
    else if (format === 'md') {
        const elementsText = text
        const title = lang === 'pl' ? `Plik logów: ${name}` : `Logs file: ${name}`
        text = `# ${title}\n\n${elementsText}`
    }

    const blob = new Blob([text], {
        type: `${format === 'txt' ? 'text/plain'
        : format === 'html' ? 'text/html'
        : format === 'md' ? 'text/markdown'
        : format === 'json' ? 'application/json'
        : 'text/csv'};charset=utf-8`
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${name}.${
        format === 'txt' ? 'txt'
        : format === 'html' ? 'html'
        : format === 'md' ? 'md'
        : format === 'json' ? 'json'
        : 'csv'
    }`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}