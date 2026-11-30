import {useLocation, useNavigate, Routes, Route, Navigate} from 'react-router-dom'
import HomePage from './Pages/HomePage'
import AnalyzePage from './Pages/AnalyzePage'
import { useEffect } from 'react'
import { useLanguage } from './locales/TranslationContext'

type PagesTypes = 'home'// types of paths

function Router() {
    const location = useLocation()
    const navigate = useNavigate()

    //current page reader
    const currentPage = (location.pathname.replace('/', '') || 'home') as PagesTypes

    //auto changing lang
    const { setLanguage } = useLanguage()
    useEffect(() => {
        const browserLang = navigator.language.toLowerCase()

        if (browserLang === 'pl') {
            setLanguage('pl')
        }
        else {
            setLanguage('en')
        }
    }, [])

    return (
        <>
            <Routes>
                <Route path='/home' element={<HomePage />}/>
                <Route path='/analyze' element={<AnalyzePage />}/>
                <Route path='*' element={<Navigate to='/home' replace/>}/>
            </Routes>
        </>
    )
}

export default Router