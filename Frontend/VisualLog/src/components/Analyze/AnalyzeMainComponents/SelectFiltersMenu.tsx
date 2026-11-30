import type { Dispatch, SetStateAction } from "react"
import {X, Trash} from 'lucide-react'
import { useLanguage } from "../../../locales/TranslationContext"
import { useToast } from "../../Others/Toast"

interface SELECTPHARAMSCHECKBOXESTYPES {
    label: string,
    itemSettings: 'visibleError' | 'visibleWarn' | 'visibleInfo' | 'visibleSuccess' | 'visibleDATES' | 'visibleIPs' | 'visibleDebug'
}

interface SelectFiltersMenuProps {
    rigthMenuState: 'select' | 'quick' | 'operators' | 'filter' | 'inspector' | 'regex' | 'incident' | 'export' | null
    setRigthMenuState: Dispatch<SetStateAction<'select' | 'quick' | 'operators' | 'filter'| 'inspector' | 'regex' | 'incident' | 'export' | null>>
    globalAnalyzeSttings: any,
    changeGlobalAnalyzeSettings: Dispatch<SetStateAction<any>>
    handleSubmitCustomPhrase: Function
    removeUserPhrase: Function
}

function SelectFiltersMenu({
    rigthMenuState, 
    setRigthMenuState,
    globalAnalyzeSttings,
    changeGlobalAnalyzeSettings,
    handleSubmitCustomPhrase,
    removeUserPhrase
}: SelectFiltersMenuProps) {
    const {t} = useLanguage()
    const {showToast} = useToast()
    const displayUserPhrases = globalAnalyzeSttings.selectPharams?.customPharams || []
    
    //UI items
    const SELECTPHARAMSCHECKBOXES: SELECTPHARAMSCHECKBOXESTYPES[] = [
        {itemSettings: 'visibleError', label: t('ana.rightSideMenu.select.errors')},
        {itemSettings: 'visibleWarn', label: t('ana.rightSideMenu.select.warn')},
        {itemSettings: 'visibleInfo', label: t('ana.rightSideMenu.select.info')},
        {itemSettings: 'visibleSuccess', label: t('ana.rightSideMenu.select.success')},
        {itemSettings: 'visibleDebug', label: t('ana.rightSideMenu.select.debug')},
        {itemSettings: 'visibleIPs', label: t('ana.rightSideMenu.select.ips')},
        {itemSettings: 'visibleDATES', label: t('ana.rightSideMenu.select.dates')},
    ]

    return (
        <div
            className={`${rigthMenuState === 'select' ? 'animate-fadeIn block' : "opacity-0 hidden"}`}
        >
            <div className="text-white">
                <button
                    className="absolute top-0 right-0 p-2 cursor-pointer"
                    onClick={() => setRigthMenuState(null)}
                >
                    <X color="red" size={40} />
                </button>
                <h2 className="text-xl text-vl-primary font-sans p-5 text-center">{t('ana.rightSideMenu.select.header')}</h2>
                <ul className="flex flex-col items-center justify-center gap-3">
                    {SELECTPHARAMSCHECKBOXES.map((el, index) => {
                        const isChecked: boolean = globalAnalyzeSttings.selectPharams[el.itemSettings]
                        return (
                            <li key={index}>
                                <label className="flex items-center gap-2 cursor-pointer select-none">
                                    <input
                                        type="checkbox"
                                        className="appearance-none w-5 h-5 border-2 border-gray-300 rounded checked:bg-vl-primary"
                                        checked={isChecked}
                                        onChange={() => {
                                            changeGlobalAnalyzeSettings((prevSettings:any) => ({
                                                ...prevSettings,
                                                selectPharams: {
                                                    ...prevSettings.selectPharams,
                                                    [el.itemSettings]: !prevSettings.selectPharams[el.itemSettings]
                                                }
                                            }))
                                        }}
                                    />
                                    <span className="font-mono text-lg">{el.label}</span>
                                </label>
                            </li>
                        )
                    })}
                </ul>
                <span className="w-full h-[2px] block bg-vl-primary mt-5"></span>
                <form className="flex flex-col gap-4 items-center" onSubmit={handleSubmitCustomPhrase({ updateSettings: changeGlobalAnalyzeSettings })}>
                    <h3 className="text-lg text-vl-secondary font-sans p-5 text-center">{t('ana.rightSideMenu.select.customSelect.header')}</h3>
                    <input
                        type="text"
                        name="customPhrase"
                        maxLength={100}
                        placeholder={t('ana.rightSideMenu.select.customSelect.inputPlaceholder')}
                        className="p-2 rounded-3xl bg-vl-primary/30"
                    />
                    <div className="flex items-center gap-3">
                        <span className="font-mono text-vl-primary">{t('ana.rightSideMenu.select.customSelect.selectedColor')}</span>
                        <input
                            type="color"
                            name="colorPhrase"
                            defaultValue='#ffff00'
                            className="p-2 bg-transparent cursor-pointer w-[70px] h-[35px]"
                        />
                    </div>
                    <button
                        type="submit"
                        className="text-black bg-vl-primary py-3 px-5 font-bold rounded-lg cursor-pointer hover:shadow-[0_0_8px_2px_var(--color-vl-primary)]"
                    >
                        {t('ana.rightSideMenu.select.customSelect.btn')}
                    </button>
                    <div className="bg-vl-secondary/20 w-full h-[150px] rounded-2xl m-4 flex flex-col overflow-y-scroll">
                        {displayUserPhrases.map((el: any, index: any) => (
                            <div key={index} className="flex items-center p-2 justify-around gap-2 font-mono text-white text-lg">
                                <span
                                    className={`w-3 h-3 rounded-full inline-block shrink-0`}
                                    style={{ backgroundColor: el.color || 'white' }}>
                                </span>
                                <span>{el.phrase}</span>
                                <button
                                    type="button"
                                    className="hover:text-red-500 cursor-pointer rounded transition-colors shrink-0"
                                    onClick={() => {
                                        removeUserPhrase({
                                            phraseText: el.phrase,
                                            settings: globalAnalyzeSttings,
                                            updateSettingsFunction: changeGlobalAnalyzeSettings,
                                            showToast: showToast,
                                            t: t
                                        })
                                    }}
                                >
                                    <Trash size={20} className="block" />
                                </button>
                            </div>
                        ))}
                    </div>
                </form>
            </div>
        </div>
    )
}

export default SelectFiltersMenu