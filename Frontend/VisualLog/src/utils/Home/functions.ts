// HOME.TSX FUNCTIONS
import { useState, useEffect, useId, useRef } from "react";
import type { HeaderTypingWordsTypes, SubHeaderTypeWord, UniwersalTypeAnimationTypes } from "../../types/functions";


//Typing effect in header
const sequencesKeys: string[] = [
    'home.FirstSec.header1',
    'home.FirstSec.header2',
    'home.FirstSec.header3',
    'home.FirstSec.header4'
]

export const useHeaderTypingWords = ({t}: HeaderTypingWordsTypes) => {
    const [sequenceIndex, setSequenceIndex] = useState<number>(0);//sequence (0, 1, 2 , 3)
    const [isDeleting, setDeleting] = useState<boolean>(false);//deleting current header text
    const [changedLangDelete, setChangedLangDelete] = useState<boolean>(false)//different deleting after lang cheange
    const [wordIndex, setWordIndex] = useState<number>(0);//wordIndex (character)
    const [currentHeaderText, setHeaderText]= useState<string>('');//current header text
    const currentFullWord: string = t(`${sequencesKeys[sequenceIndex]}`);//current word from sequence

    const currentLangCheck: string = t(`${sequencesKeys[0]}`)
    const [lastLanguageWord, setLangWord] = useState<string>(currentLangCheck)//last language string before changed

    useEffect(() => {
        if (lastLanguageWord != currentLangCheck) {
            setChangedLangDelete(true)
            setLangWord(currentLangCheck)
            setDeleting(true)
        }
    }, [currentLangCheck, lastLanguageWord])

    //words
    useEffect(() => {
        //deleting character
        if (isDeleting) {
            if (wordIndex > 0) {
                const deleteWord = setTimeout(() => {
                    setHeaderText((prev) => prev.slice(0, -1))//removing one char
                    setWordIndex((prev) => prev - 1)//removing 1 from word index
                }, 40)//40ms

                return () => clearTimeout(deleteWord)
            }
            else {
                setDeleting(false)//do not delete

                if (changedLangDelete) {
                    //dont type new sequence, type all sequences from start
                    setSequenceIndex(0)
                    setChangedLangDelete(false)
                    return
                }
                //if normal deleting, next sequence word
                setSequenceIndex((prev) => prev + 1)//next sequence
                return
            }
        }
        //typing one word
        if (!isDeleting && wordIndex < (currentFullWord?.length ?? 0)) {
            const typeWord = setTimeout(() => {
                setHeaderText((prev) => prev + currentFullWord?.[wordIndex]);//adding char to current text
                setWordIndex((prev) => prev + 1);//adding index
            }, 50);//80ms

            return () => clearTimeout(typeWord)
        }

        //checking length
        if (!isDeleting && wordIndex === (currentFullWord?.length)) {
            //last sequence stays
            if (sequenceIndex === sequencesKeys.length - 1) {
                return
            }
            const startDelete = setTimeout(() => {
                setDeleting(true);//delete
            }, 1500)//1,5sec break

            return () => clearTimeout(startDelete)
        }
    }, [wordIndex, isDeleting, sequenceIndex, sequencesKeys, currentHeaderText.length, changedLangDelete])
    return currentHeaderText
}

//typing effects in subHeader
export const useTypeSubHeader = ({t}: SubHeaderTypeWord) => {
    const [typedCharactersIndex, setTypedCharIndex] = useState<number>(0)//index
    const [typedChar, setTypedChar] = useState<string>('')//typed characters
    const fullWord = t('home.FirstSec.subHeader')//full subheader word
    const [lastLanguageWord, setLastLangWord] = useState<string>(fullWord)//last language word (before lang change)
    const [isDeleting, setDelete] = useState<boolean>(false)//deleting char state

    useEffect(() => {
        //reacting for lang change
        if (lastLanguageWord != fullWord) {
            setDelete(true)//deleting is turned on
            setLastLangWord(fullWord)//updating last lang word
        }
    }, [fullWord])

    useEffect(() => {
        //type one char with delay
        if (typedCharactersIndex < fullWord.length && !isDeleting) {
            const typeOneChar = setTimeout(() => {
                setTypedChar((prev) => prev + fullWord?.[typedCharactersIndex])//adds one more char
                setTypedCharIndex((prev) => prev + 1)//adds one to index
            }, 40)//60ms
            return () => clearTimeout(typeOneChar)//clearing delay
        }

        //deleting last one char
        if (isDeleting) {
            if (typedCharactersIndex > 0) {
                const deleteOneChar = setTimeout(() => {
                    setTypedChar((prev) => prev.slice(0, -1))//slicing one character
                    setTypedCharIndex((prev) => prev - 1)//changing index
                }, 40)//80ms
                return () => clearTimeout(deleteOneChar)
            }
            else {
                setDelete(false)//reseting deleting state
            }
        }

        if (typedCharactersIndex >= fullWord.length && !isDeleting) {
            return
        }
    }, [typedCharactersIndex, fullWord, t, isDeleting])

    return typedChar
}

//uniwersal for all sections (reference)
export const useUniversalTypeAnimation = ({t, elementTranslateCode}: UniwersalTypeAnimationTypes) => {

    const unique = useId()//unique id for element
    const validHtmlID = `type-anim-${unique.replace(/:/g, '')}`//format for html
    const elementREF = useRef<HTMLElement | null>(null)//element reference

    const [isVisible, setIsVisible] = useState<boolean>(false)//when its true the function start typing
    const modeREF = useRef<'type' | 'delete'>('type')//typing or deleting mode
    const translatedContent: string = t(elementTranslateCode)//translatedContent
    let charIndexREF = useRef<number>(0)//index for char
    const textREF = useRef<string>(translatedContent)//textRef (It will update after a translatedContent change)
    const pendingTextREF = useRef<string>(translatedContent)//pending after change lang

    //observer
    useEffect(() => {
        const currentEL = elementREF.current
        //if element does not exists or intersection observer is undefined return
        if (!currentEL || typeof IntersectionObserver === 'undefined') return
        currentEL.textContent = ''//clears text content before typing

        //when observed change visible
        const startCallBack = (entries: IntersectionObserverEntry[], observer: IntersectionObserver) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setIsVisible(true)//here the types starts
                    observer.unobserve(entry.target)//unobserving after typing
                }
            })
        }
        //observer config
        const observer = new IntersectionObserver(startCallBack, {
            root: null,
            threshold: 0.2//20% of element must be visible to start
        })
        observer.observe(currentEL)//starts observe

        //save return after exit
        return () => {
            if (currentEL) observer.unobserve(currentEL)
        }
    }, [])

    //typing and deleting useeffect
    useEffect(() => {
        if (!isVisible) return

        //start delete if langauage and visible is not the same
        if (pendingTextREF.current !== translatedContent) {
            modeREF.current = 'delete'//change mode to delete
            pendingTextREF.current = translatedContent//change pending to translatedContent variable content
        }

        //time out
        let timeOutId: number

        const tick = () => {
            const el = elementREF.current
            if (!el) return//when element doesnt exists return

            //typing
            if (modeREF.current === 'type') {
                if (charIndexREF.current < textREF.current.length) {
                    el.textContent += textREF.current[charIndexREF.current]//plus one char
                    charIndexREF.current += 1//plus one to index
                    timeOutId = setTimeout(tick, 30)//timeout for next
                }
            }
            //deleting
            else if (modeREF.current === 'delete') {
                if (el.textContent.length > 0) {
                    el.textContent = (el.textContent || '').slice(0, -1)//removes one char
                    charIndexREF.current -= 1//minus one from index
                    timeOutId = setTimeout(tick, 20)//timeout for next
                }
                //when all the char removed start typing in new language
                else {
                    textREF.current = pendingTextREF.current//pending is now main text
                    charIndexREF.current = 0//reseting index
                    modeREF.current = 'type'//changing type
                    timeOutId = setTimeout(tick, 30)//delay
                }
            }
        }

        timeOutId = setTimeout(tick, 30)//starts loop with 40ms delay
        
        return () => clearTimeout(timeOutId)//save exit (clear delay)
    }, [isVisible, translatedContent])
    return {validHtmlID, elementREF, isVisible}//return validHTMLID and element ref
    //isVisible is a not important only info frontend
}