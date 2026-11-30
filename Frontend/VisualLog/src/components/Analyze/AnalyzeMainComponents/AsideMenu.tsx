import type { Dispatch, SetStateAction } from 'react'
import VLSMALLICON from '../../../assets/VisualLog_small_logo_nobg.png'
import { useLanguage } from '../../../locales/TranslationContext'

interface AsideMenuProps {
    rigthMenuState: 'select' | 'quick' | 'operators' | 'filter'| 'inspector' | 'regex' | 'incident' | 'export' | null,
    setRigthMenuState: Dispatch<SetStateAction<'select' | 'quick' | 'operators' | 'filter' | 'inspector' | 'regex' | 'incident' | 'export' | null>>
}

function AsideMenu({ rigthMenuState, setRigthMenuState}: AsideMenuProps) {
    const { t } = useLanguage()//lang
    
    //UI elements
    const MAINMENUBUTTONS = [
        {itemState: "select", label: t('ana.rightSideMenu.main.btns.select')},
        {itemState: "quick", label: t('ana.rightSideMenu.main.btns.quick')},
        {itemState: "operators", label: t('ana.rightSideMenu.main.btns.operators')},
        {itemState: "filter", label: t('ana.rightSideMenu.main.btns.filter')},
        {itemState: "inspector", label: t('ana.rightSideMenu.main.btns.inspector')},
        {itemState: "regex", label: t('ana.rightSideMenu.main.btns.regex')},
        {itemState: "incident", label: t('ana.rightSideMenu.main.btns.incident')},
        {itemState: "export", label: t('ana.rightSideMenu.main.btns.export')}
    ]

    return (
        <div
            className={`${rigthMenuState === null ? 'animate-fadeIn block' : 'opacity-0 hidden'} flex flex-col gap-15 items-center`}>
            <div className="flex flex-col items-center justify-center gap-3">
                <img
                    src={VLSMALLICON}
                    alt="visual log™ small logo"
                    className="w-20 h-auto"
                />
                <h1 className="text-vl-secondary text-2xl font-sans">{t('ana.rightSideMenu.main.header')}</h1>
            </div>
            <div className="text-black flex flex-col items-center gap-5">
                {MAINMENUBUTTONS.map((el: any, index: number) => (
                    <div key={index}>
                        <button
                            className="bg-vl-primary py-3 px-5 font-bold rounded-lg cursor-pointer hover:shadow-[0_0_8px_2px_var(--color-vl-primary)] transition-shadow duration-300"
                            onClick={() => setRigthMenuState(el.itemState as 'select' | 'quick'| 'operators' | 'filter' | 'inspector' | null)}>
                            {el.label}
                        </button>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default AsideMenu