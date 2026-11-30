import { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import { calculateQuickStats } from "../../../utils/AnalyzeMain/functions";
import { useLanguage } from "../../../locales/TranslationContext";
import {X, CircleX, CircleAlert, Info, CircleCheck, Calendar, Network, Bug} from 'lucide-react'

export interface QuickStatsData {
    error: number;
    warn: number;
    info: number;
    success: number;
    debug: number
    ips: number;
    dates: number;
}

interface QuickStatsProps {
    rigthMenuState: 'select' | 'quick' | 'operators' | 'filter' | 'inspector' | 'regex' | 'incident' | 'export' | null,
    setRigthMenuState: Dispatch<SetStateAction<'select' | 'quick' | 'operators' | 'filter' | 'inspector' | 'regex' | 'incident' | 'export' | null>>,
    globalAnalyzeSttings: any,
    fileText: string
}
function QuickStats({ rigthMenuState, setRigthMenuState, globalAnalyzeSttings, fileText }: QuickStatsProps) {
    const { t } = useLanguage()//lang
    const [quickStats, setQuickStats] = useState<QuickStatsData | null>()//quick stats state

    //quick stats calculate after accept file
    useEffect(() => {
        const stats = calculateQuickStats({settings: globalAnalyzeSttings, rawTextFile: fileText})
        setQuickStats(stats)//upading stats
    }, [fileText])

    //quick stats UI elements
    const QUICKSTATS = [
        {itemTranslateCode: 'errors', data: quickStats?.error, icon: <CircleX color="red" size={30}/>},
        {itemTranslateCode: 'warns', data: quickStats?.warn, icon: <CircleAlert color="orange" size={30}/>},
        {itemTranslateCode: 'informations', data: quickStats?.info, icon: <Info color="blue" size={30}/>},
        {itemTranslateCode: 'success', data: quickStats?.success, icon: <CircleCheck color="green" size={30}/>},
        {itemTranslateCode: 'debug', data: quickStats?.debug, icon: <Bug color="purple" size={30}/>},
        {itemTranslateCode: 'dates', data: quickStats?.dates, icon: <Calendar color="gray" size={30}/>},
        {itemTranslateCode: 'Ips', data: quickStats?.ips, icon: <Network color="gray" size={30}/>},
    ]

    return (
        <div
            className={`${rigthMenuState === 'quick' ? 'animate-fadeIn block' : 'opacity-0 hidden'}`}
        >
            <div className="text-white">
                <button
                    className="absolute top-0 right-0 p-2 cursor-pointer"
                    onClick={() => setRigthMenuState(null)}
                >
                    <X color="red" size={40} />
                </button>
                <h2 className="text-xl text-vl-primary font-sans p-5 text-center">{t('ana.rightSideMenu.quick.header')}</h2>
                <div className="flex flex-col items-center gap-5">
                    {QUICKSTATS.map((el: any, index: any) => (
                        <p
                            key={index}
                            className="text-2xl text-vl-primary flex items-center justify-center gap-4 font-mono">
                            {el.icon}
                            {t(`ana.rightSideMenu.quick.stats.${el.itemTranslateCode}`)}
                            <span className="font-bold">{el.data}</span>
                        </p>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default QuickStats