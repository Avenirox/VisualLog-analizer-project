import { useLanguage } from '../../locales/TranslationContext'
import { useEffect, useState } from 'react'
import { useHeaderTypingWords, useTypeSubHeader, useUniversalTypeAnimation } from '../../utils/Home/functions'
import VLMainLogo from '../../assets/VisualLog_main_logo.jpeg'
import VLSMALL from '../../assets/VisualLog_small_logo_nobg.png'
import GitHubLogo from '../../assets/GitHub_Invertocat_White_Clearspace.png'
import aveniroxLogo from '../../assets/aveniroxLogo.png'
import { ExternalLink, FileSearchCorner, Gauge, GaugeCircle, LayoutPanelLeft, Lock, Logs } from 'lucide-react'

function Home() {
    const {t, language} = useLanguage()

    //header type effect
    const currentHeaderText: string = useHeaderTypingWords({
        t,
    })
    
    const currentSubHeaderText: string = useTypeSubHeader({
        t,
    })

    //elements
    //section 2 elements
    const SECTION2ELEMENTS = [
        {num: 1, header: t('home.Sec2.header'), subHeader: t('home.Sec2.subHeader'), icon: <GaugeCircle color='#00FF00' size={50}/>},
        {num: 2, header: t('home.Sec2.header2'), subHeader: t('home.Sec2.subHeader2'), icon: <ExternalLink color='#00FF00' size={50}/>}
    ]

    //elements section 3
    const SECTION3TABLE = [
        {Col1: t('home.Sec3.tableContent.supformat'), Col2: '192.168.1.10 - - [GET /api 200]', Col3: t('home.Sec3.tableContent.whatItDo')},
        {Col1: t('home.Sec3.tableContent.supformat2'), Col2: '{"level":"error","msg":"DB timeout"}', Col3: t('home.Sec3.tableContent.whatItDo2')},
        {Col1: t('home.Sec3.tableContent.supformat3'), Col2: '[2026-10-01] [ERROR] AuthModule', Col3: t('home.Sec3.tableContent.whatItDo3')}
    ]

    const SECTION3BENEFITS = [
        {num: 1, header: t('home.Sec3.privacy.header'), icon: <Lock size={50} color='#00FF00'/>},
        {num: 2, header: t('home.Sec3.precision.header'), icon: <FileSearchCorner size={50} color='#00FF00'/>},
        {num: 3, header: t('home.Sec3.speed.header'), icon: <Gauge size={50} color='#00FF00'/>},
        {num: 4, header: t('home.Sec3.easyToUse.header'), icon: <LayoutPanelLeft size={50} color='#00FF00'/>}
    ]
    //elements section 4
    const SECTION4HOWITWORKS = [
        {num: 1, header: t('home.Sec4.howItWorks.header1')},
        {num: 2, header: t('home.Sec4.howItWorks.header2')},
        {num: 3, header: t('home.Sec4.howItWorks.header3')}
    ]


    //function for multiple uniwersal type animation
    function useUniwersalAnimationVariables(t: any, keys: string[]) {
        return keys.reduce((acc, key) => {
            acc[key] = useUniversalTypeAnimation({ t: t, elementTranslateCode: key})//only one key
            return acc
        }, {} as Record<string, any>)
    }

    //animations for items
    const uniwersalAnim = useUniwersalAnimationVariables(t, [
        'home.Sec2.subHeader',
        'home.Sec2.subHeader2',

        'home.Sec3.privacy.content',
        'home.Sec3.precision.content',
        'home.Sec3.speed.content',
        'home.Sec3.easyToUse.content',

        'home.Sec4.howItWorks.content1',
        'home.Sec4.howItWorks.content2',
        'home.Sec4.howItWorks.content3',

        'home.Sec5.header',
        'home.Sec5.subHeader',
    ])
    
    //current date and time for details (from selected language)
    function getCurrentLang(lang: string) {
        if (lang === 'pl') {
            return 'pl-PL'//when app lang is polish get poland time
        }
        else {
            return 'en-EN'//else get en time
        }
    }
    const currentLang = getCurrentLang(language)//gets app language in date format
    const now = new Date()//now
    const localDate = now.toLocaleString(currentLang)//local date

    useEffect(() => {
        if (language === 'pl') {
            document.title = `Visual Log - Menu główne`
        } 
        else {
            document.title = `Visual Log - Home menu`
        }
    }, [language])

    return (
        <>
            <div className="w-[100dvw] h-[100dvh] relative overflow-x-hidden">
                <div className='fixed inset-0 pointer-events-none'>
                    <div className="absolute -left-20 -top-20 w-[900px] h-[800px] bg-emerald-600/30 rounded-full blur-[80px]" />
                    <div className="absolute -bottom-20 -right-20 w-[900px] h-[800px] bg-vl-primary/20 rounded-full blur-[80px]" />
                </div>
                <section className="w-full h-full">
                    <div className='w-full h-full flex flex-col gap-10 items-center justify-center'>
                        <img
                            src={VLMainLogo}
                            alt="Visual Log main logo"
                            className='w-80 h-auto'
                        />
                        <div className='text-vl-primary flex items-center justify-left text-3xl font-sans font-semibold tracking-tighter text-center p-2'>
                            <h2>{t('home.FirstSec.firstHeaderElement')} <span>{currentHeaderText || ''}</span> {t('home.FirstSec.secondHeaderElement')}</h2>
                        </div>
                        <span className='block w-[600px] h-[2px] bg-vl-primary'></span>
                        <div className='text-vl-primary flex items-center justify-left text-2xl font-mono text-center'>
                            <h1>{currentSubHeaderText || ''}
                                <span className={`animate-blink`}>|</span>
                            </h1>
                        </div>
                        <div>
                            <button
                                className='bg-vl-primary py-3 px-5 font-bold animate-fadeIn rounded-lg cursor-pointer hover:shadow-[0_0_8px_2px_var(--color-vl-primary)] transition-shadow duration-300'
                            >
                                {t('home.FirstSec.buttonGetStarted')}
                            </button>
                        </div>
                        <div className='text-vl-primary absolute left-0 bottom-0 font-mono md:text-sm text-xs'>
                            <h4>{t('home.FirstSec.detail', {time: localDate})}</h4>
                        </div>
                    </div>
                </section>
                <section className='w-full min-h-[700px] bg-white/10 md:p-20 flex flex-col justify-center gap-20 my-20 py-20'>
                    <div className='w-full flex justify-start'>
                        <h2 className='text-vl-primary text-3xl font-sans font-semibold tracking-tighter ml-10'>{t('home.Sec2.main')}</h2>
                    </div>
                    <div className='grid grid-cols-[repeat(auto-fit,_minmax(400px,_1fr))] gap-10'>
                        {SECTION2ELEMENTS.map((element, index) => {
                            const currentAnimation = element.num === 1 ? uniwersalAnim['home.Sec2.subHeader'] : uniwersalAnim['home.Sec2.subHeader2']
                            const currentVisibleInfo = currentAnimation.isVisible

                            return (
                                <div className='min-h-[350px] flex flex-col items-center justify-center gap-8 bg-vl-primary/20 p-5 rounded-3xl' key={index}>
                                    <div className={currentVisibleInfo ? 'animate-fadeIn' : 'opacity-0'}>{element.icon}</div>
                                    <h2
                                        className={`text-vl-primary text-2xl z-10 ${currentVisibleInfo ? 'animate-fadeIn' : 'opacity-0'}`}>
                                        {element.header}
                                    </h2>
                                    <h3
                                        className='text-vl-secondary text-xl w-[80%] text-center z-10'
                                        id={currentAnimation.validHtmlID}
                                        ref={currentAnimation.elementREF as any}>
                                    </h3>
                                </div>
                            )
                        })}
                    </div>   
                    <a
                        className={`text-vl-primary font-mono md:text-sm text-xs`}
                        href=''>
                        {t('home.Sec2.githubLinkInfo', {time: localDate})}
                    </a>                
                </section>
                <section className='w-full min-h-[500px] bg-white/10 flex flex-col justify-center md:px-20 py-20'>
                    <h2 className='text-vl-primary text-3xl font-sans font-semibold tracking-tighter pb-20 ml-10'>{t('home.Sec3.header')}</h2>
                    <div className='grid grid-cols-[repeat(auto-fit,_minmax(400px,_1fr))] gap-6 w-full'>
                        <div className='md:col-span-2 flex flex-col gap-5 items-center justify-center bg-vl-primary/20 p-10 rounded-3xl'>
                            <Logs size={50} color='#00FF00'/>
                            <h3 className='text-vl-primary text-2xl'>{t('home.Sec3.table.header')}</h3>
                            <div className='w-full overflow-x-scroll'>
                                <table className='text-vl-primary bg-zinc-800'>
                                    <thead>
                                        <tr className='text-lg border-2 border-color-vl-primary'>
                                            <th className='px-6 py-2 border-r-2 border-color-vl-primary'>{t('home.Sec3.table.supformat')}</th>
                                            <th className='px-6 py-2 border-r-2 border-color-vl-primary'>{t('home.Sec3.table.example')}</th>
                                            <th className='px-6 py-2'>{t('home.Sec3.table.whatItDo')}</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {SECTION3TABLE.map((col, index) => (
                                            <tr key={index} className='text-center border-2 border-color-vl-primary'>
                                                <td className='px-6 py-2 border-r-2 border-color-vl-primary'>{col.Col1}</td>
                                                <td className='px-4 border-r-2 border-color-vl-primary'>{col.Col2}</td>
                                                <td className='px-6 py-2'>{col.Col3}</td>
                                            </tr>    
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                        {SECTION3BENEFITS.map((el, index) => {
                            let currentAnimation;

                            switch (el.num) {
                                case 1:
                                    currentAnimation = uniwersalAnim['home.Sec3.privacy.content']
                                    break
                                case 2:
                                    currentAnimation = uniwersalAnim['home.Sec3.precision.content']
                                    break
                                case 3:
                                    currentAnimation = uniwersalAnim['home.Sec3.speed.content']
                                    break
                                case 4:
                                    currentAnimation = uniwersalAnim['home.Sec3.easyToUse.content']
                                    break
                            }

                            const currentVisibleState = currentAnimation?.isVisible

                            return (
                                <div key={index} className={`min-h-[350px] flex flex-col gap-5 items-center justify-center bg-vl-primary/20 py-10 rounded-3xl ${currentVisibleState ? 'animate-fadeIn' : 'opacity-0'}`}>
                                    {el.icon}
                                    <h2 className={`text-vl-primary text-2xl`}>{el.header}</h2>
                                    <h3 
                                        className='text-vl-secondary text-xl w-[80%] text-center z-10'
                                        ref={currentAnimation?.elementREF as any}
                                        id={currentAnimation?.validHtmlID}>
                                    </h3>
                                </div>
                            )
                        })}
                    </div>
                </section>
                <section className='w-full min-h-[650px] bg-white/10 flex flex-col gap-10 justify-center md:px-20 my-20 p-10'>
                    <h2 className='text-vl-primary text-3xl font-sans font-semibold tracking-tighter'>{t('home.Sec4.header')}</h2>
                    <div className='grid grid-cols-[repeat(auto-fit,_minmax(300px,_1fr))] gap-10'>
                        {SECTION4HOWITWORKS.map((el, index) => {
                            //searching for current animation element
                            let currentAnimation;
                            switch (el.num) {
                                case 1:
                                    currentAnimation = uniwersalAnim['home.Sec4.howItWorks.content1']
                                    break
                                case 2:
                                    currentAnimation = uniwersalAnim['home.Sec4.howItWorks.content2']
                                    break
                                case 3:
                                    currentAnimation = uniwersalAnim['home.Sec4.howItWorks.content3']
                                    break
                            }


                            return (
                                <div key={index} className={`min-h-[400px] flex flex-col items-center justify-center gap-4 bg-vl-primary/20 rounded-2xl ${currentAnimation.isVisible ? 'animate-fadeIn' : 'opacity-0'}`}>
                                    <span className='text-vl-primary/90 text-6xl font-mono tracking-thighter'>{index + 1}</span>
                                    <h2 className='text-vl-primary text-2xl'>{el.header}</h2>
                                    <h3 
                                        className='text-vl-secondary text-xl w-[80%] text-center z-10'
                                        ref={currentAnimation?.elementREF as any}
                                        id={currentAnimation?.validHtmlID}>
                                    </h3>
                                </div>
                            )
                        })}
                    </div>
                </section>
                <section className='w-full min-h-[600px] bg-white/10 flex flex-col gap-20 justify-center items-center px-10 my-20 relative'>
                    <h2 
                        className='text-vl-primary text-4xl font-sans font-semibold tracking-tighter'
                        ref={uniwersalAnim['home.Sec5.header']?.elementREF as any}
                        id={uniwersalAnim['home.Sec5.header']?.validHtmlID}> 
                    </h2>
                    <h3 
                        className='text-2xl font-sans text-vl-secondary text-center'
                        ref={uniwersalAnim['home.Sec5.subHeader']?.elementREF as any}
                        id={uniwersalAnim['home.Sec5.subHeader']?.validHtmlID}>
                    </h3>
                    <button
                        className={`bg-vl-primary py-3 px-5 font-bold rounded-lg cursor-pointer hover:shadow-[0_0_8px_2px_var(--color-vl-primary)] transition-shadow duration-300 ${uniwersalAnim['home.Sec5.subHeader'].isVisible ? 'animate-fadeIn' : 'opacity-0'}`}>
                        {t('home.Sec5.btn')}
                    </button>
                    <h3 className='absolute font-mono text-vl-primary bottom-0 left-0 text-xs md:text-sm'>{t('home.Sec5.detailInfo', {time: localDate})}</h3>
                </section>
                <footer className='relative z-99 w-full min-h-[300px] p-10 bg-vl-surface flex flex-col items-center justify-center gap-10 mt-20'>
                    <div className='flex items-center gap-10'>
                        <div className='flex flex-col items-center gap-4'>
                            <img 
                                src={VLSMALL} 
                                alt="Visual log small logo" 
                                className='w-30 h-auto'
                            />
                            <span className='font-mono text-vl-secondary text-xl text-center'>{t('home.footer.header')}</span>
                        </div>
                        <a href="">
                            <img 
                                src={GitHubLogo} 
                                alt="GitHub white logo" 
                                className='w-30 h-auto'
                            />
                        </a>
                    </div>
                    <span className='block w-full h-[2px] bg-vl-secondary'></span>
                    <img 
                        src={aveniroxLogo} 
                        alt="AveniroxTM logo"
                        className='w-30 h-auto invert' 
                    />
                    <span className='font-mono text-vl-secondary text-center'>{t('home.footer.avenirox')}</span>
                </footer>
            </div>
        </>
    )
}

export default Home