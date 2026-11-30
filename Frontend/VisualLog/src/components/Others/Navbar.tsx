import { useEffect, useState } from "react";
import { useLanguage } from "../../locales/TranslationContext";
import { Languages } from 'lucide-react'
import { NavLink, useLocation } from "react-router-dom";
import type { PageTypes } from "../../types/common";
import VLNavbarLogo from '../../assets/VisualLog_navbar_logo_no_bg.png'

function Navbar() {
    const {t, language, setLanguage} = useLanguage()
    const [langMenuOpen, setLangMenuOpen] = useState<boolean>(false)//navbar open/close state
    const pathName: PageTypes = (useLocation().pathname).replace('/', '') as PageTypes//pathname (/home /analyze)
    
    return (
        <>
            <div className="w-[100dvw] flex justify-center">
                <div className="w-[100dvw] max-w-[99%] h-auto m-4 py-4 px-8 bg-vl-surface rounded-2xl flex items-center justify-between fixed z-50">
                    <div className="flex items-center justify-center md:gap-14 gap-7">
                        <div>
                            <img 
                                src={VLNavbarLogo} 
                                alt="Visual Log logo (small)" 
                                className="md:w-60 w-20 h-auto"
                            />
                        </div>
                        <div className="flex gap-6">
                            <NavLink 
                                to={'/home'}
                                className={`text-lg border-b-2 border-transparent hover:border-vl-primary/90 hover:text-vl-primary/90 hover:text-shadow-lg cursor-pointer transition-all duration-300 ${pathName === 'home' ? 'text-vl-secondary' : 'text-white'}`}
                            >
                            {t('nav.buttons.home')}
                            </NavLink>
                            <NavLink 
                                to={'/analyze'}
                                className={`text-lg border-b-2 border-transparent hover:border-vl-primary/90 hover:text-vl-primary/90 hover:text-shadow-lg cursor-pointer transition-all duration-300 ${pathName === 'analyze' ? 'text-vl-secondary' : 'text-white'}`}
                            >
                            {t('nav.buttons.analyze')}
                            </NavLink>
                        </div>
                    </div>
                    <div className="relative">
                        <button 
                            className="p-2 bg-vl-secondary rounded-lg cursor-pointer hover:bg-vl-primary/90 transition-bg duration-300"
                            onClick={() => setLangMenuOpen(!langMenuOpen)}
                        >
                        <Languages />
                        </button>
                        {langMenuOpen && (
                            <div className="absolute min-w-[200px] left-1/2 -translate-x-[80%] bg-vl-surface m-2 flex flex-col z-50">
                                <button 
                                    className="bg-vl-secondary/80 hover:bg-vl-primary/90 p-2 w-[calc(100%-1rem)] mx-2 my-2 text-lg cursor-pointer transition-bg duration-300"
                                    onClick={() => {setLanguage('pl'); setLangMenuOpen(false)}}
                                >
                                Polski
                                </button>
                                <button 
                                    className="bg-vl-secondary/80 hover:bg-vl-primary/90 p-2 w-[calc(100%-1rem)] mx-2 mb-2 text-lg cursor-pointer transition-bg duration-300"
                                    onClick={() => {setLanguage('en'); setLangMenuOpen(false)}}
                                >
                                English US
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    )
}

export default Navbar