import { Download, X } from "lucide-react";
import { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import { useLanguage } from "../../../locales/TranslationContext";
import type { textElType } from "../AnalyzeMain";
import { exportFile } from "../../../utils/AnalyzeMain/functions";
import { useToast } from "../../Others/Toast";

interface ExportFileProps {
    rigthMenuState: 'select' | 'quick' | 'operators' | 'filter' | 'inspector' | 'regex' | 'incident' | 'export' | null
    setRigthMenuState: Dispatch<SetStateAction<'select' | 'quick' | 'operators' | 'filter' | 'inspector' | 'regex' | 'incident' | 'export' | null>>,
    textEL: textElType[]
}

interface settingsDataTypes {
    fileType: string,
    fileName: string,
    fileLines: 'from 1' | 'original'
}

function ExportFile({ rigthMenuState, setRigthMenuState, textEL }: ExportFileProps) {
    const {t, language} = useLanguage()
    const {showToast} = useToast()
    const exportTranslate = 'ana.rightSideMenu.export'
    const [settingsData, updateSettingsData] = useState<settingsDataTypes>({
        fileType: 'txt',
        fileName: "",
        fileLines: "original"
    })
    const EXPORTTYPEELEMENTS = [
        {id: 'txt', label: t(`${exportTranslate}.settings.txt`)},
        {id: 'html', label: t(`${exportTranslate}.settings.html`)},
        {id: 'md', label: t(`${exportTranslate}.settings.md`)},
        {id: 'json', label: t(`${exportTranslate}.settings.json`)},
        {id: 'csv', label: t(`${exportTranslate}.settings.csv`)}
    ]

    //automatic name set (time)
    useEffect(() => {
        const now = new Date()
        const day = now.getDate()
        const month = now.getMonth()
        const year = now.getFullYear()

        updateSettingsData(prev => ({
            ...prev,
            fileName: `logs_${day}-${month}-${year}`
        }))
    }, [])

    return (
        <>
            <div
                className={`${rigthMenuState === 'export' ? 'animate-fadeIn block' : 'hidden opacity-0'}`}
            >
                <div className="text-white">
                    <button
                        className="absolute top-0 right-0 p-2 cursor-pointer"
                        onClick={() => setRigthMenuState(null)}
                    >
                        <X color="red" size={40} />
                    </button>
                    <h2 className="text-xl text-vl-primary font-sans p-5 text-center">{t(`${exportTranslate}.header`)}</h2>
                    <div className="flex flex-col items-center">
                        <p className="text-vl-secondary font-mono text-center">1. {t(`${exportTranslate}.settings.type`)}</p>
                        <form className="flex flex-col items-center gap-2 mt-5">
                            {EXPORTTYPEELEMENTS.map((el,index) => (
                                <div className="flex items-center" key={index}>
                                    <input
                                        type="radio"
                                        id={el.id}
                                        name="fileType"
                                        value={el.id}
                                        checked={settingsData.fileType === el.id}
                                        className="appearance-none w-4 h-4 checked:bg-vl-primary bg-white border-3 border-black rounded-full cursor-pointer"
                                        onChange={() => updateSettingsData(prev => ({
                                            ...prev,
                                            fileType: el.id
                                        }))}
                                    />
                                    <label htmlFor={el.id} className="cursor-pointer">{el.label}</label>
                                </div>
                            ))}
                        </form>
                        <p className="text-vl-secondary font-mono text-center mt-5 mb-2">2. {t(`${exportTranslate}.settings.name`)}</p>
                        <div className="flex items-center flex-col">
                            <input 
                                type="text"
                                maxLength={200}
                                className="bg-vl-primary/30 py-2 px-4 rounded-xl text-vl-secondary"
                                onChange={(e) => updateSettingsData(prev => ({
                                    ...prev,
                                    fileName: e.target.value
                                }))}
                                value={settingsData.fileName}
                                id="fileNameInput"
                                placeholder={t(`${exportTranslate}.settings.placeholder`)}
                            />
                            {settingsData.fileName.includes('.') && (
                                <p className="text-red-400 font-bold mt-2 text-center">{t(`${exportTranslate}.settings.advice`)}</p>
                            )}
                        </div>
                        <span className="text-vl-secondary font-mono text-center mt-5 mb-2">3. {t(`${exportTranslate}.settings.fileLines`)}</span>
                        <label className="relative inline-flex items-center cursor-pointer select-none">
                            <span className="text-sm">{t(`${exportTranslate}.settings.newLines`)}</span>
                            <input 
                                type="checkbox" 
                                className="sr-only peer"
                                checked={settingsData.fileLines === 'from 1' ? false : true}
                                onChange={() => updateSettingsData(prev => ({
                                    ...prev,
                                    fileLines: settingsData.fileLines === 'from 1' ? 'original' : 'from 1'
                                }))}
                            />
                            <div
                                className="relative w-11 h-6 bg-zinc-600 rounded-full mx-3 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all">
                            </div>
                            <span className="text-sm">{t(`${exportTranslate}.settings.oldLines`)}</span>
                        </label>
                        <p className="italic text-white opacity-90 mt-5">{t(`${exportTranslate}.settings.info`, { lines: textEL.map(el => el).length })}</p>
                        <button
                            onClick={() => {exportFile({ textEL: textEL, settingsExport: settingsData, lang: language }); showToast(t(`${exportTranslate}.export`), t(`${exportTranslate}.exportCon`), 'info', Download)}}
                            className="mt-2 text-black bg-vl-primary p-2 font-bold rounded-lg cursor-pointer hover:shadow-[0_0_8px_2px_var(--color-vl-primary)] transition-shadow duration-300"
                        >
                            {t(`${exportTranslate}.settings.export`)}
                        </button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default ExportFile