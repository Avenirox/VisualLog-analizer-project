import { useEffect, useState } from 'react'
import { LanguageProvider, useLanguage } from './locales/TranslationContext'
import Router from './Router'

function App() {

  return (
    <>
      <LanguageProvider>
        <Router />
      </LanguageProvider>
    </>
  )
}

export default App
