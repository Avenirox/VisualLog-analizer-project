import { useCallback, useEffect, useState } from "react";
import { useLanguage } from "../../locales/TranslationContext";
import { useDropzone } from "react-dropzone";
import { formatFileSize } from "../../utils/UploadAnalyzeStep/functions";

interface FileProp {
    onFileSubmit: (FILE: File) => void
}

function Analyze({onFileSubmit}: FileProp) {
    const {t, language} = useLanguage()
    const [file, setFile] = useState<File | null>(null)

    const [fileCharCount, setFileCharCount] = useState<number | null>(null)//file character counts
    const [acceptInputValue, updateAcceptInputValue] = useState<string>('')//Y/N input for accept analyze file
    const [isAccepted, setIsAccepted] = useState<boolean | null>(null)//accepted file state

    const [dontFitMenu, setFitMenu] = useState<boolean>(true)

    //reading length after upload
    useEffect(() => {
        if (!file) return

        //prevent analyze a image, pdf, video e.g. and removing it
        const fileExtention = file.name.slice(file.name.lastIndexOf('.')).toLowerCase()// .log | .txt e.g.
        const allowedTypes = ['text/plain', 'application/json', 'text/csv', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
        const allowedExtensions = ['.txt', '.log', '.csv', '.json', '.docx']

        const isValidType = allowedTypes.includes(file.type)
        const isValidExtension = allowedExtensions.includes(fileExtention)

        if (!isValidExtension && !isValidType) {
            setFile(null),
            setIsAccepted(null)
            return
        }

        //reading length of char
        const reader = new FileReader()

        reader.onload = (e) => {
            const text = e.target?.result
            if (typeof text === 'string') {
                setFileCharCount(text.length)
            }
        }

        reader.readAsText(file)
    }, [file])

    //----drag i drop upload functions----
    //drop function
    const onDrop = useCallback((acceptedFiles: any) => {
        if (acceptedFiles.length > 0) {
            setFile(acceptedFiles[0])//update state
        }
    }, [])

    //dropzone settings
    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        accept: {
            'text/plain': ['.txt', '.log'],//raw text files
            'application/json': ['.json'], //json format files
            'text/csv': ['.csv'], //csv logs format
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'], // word documents
        },
        onDrop,//drop function
        multiple: false//only one file max upload
    })


    //important variables
    const uploadedDate = new Date().toLocaleString()

    //analyze and send file to analyzer (validate)
    const handleAcceptInput = (e: any) => {
        e.preventDefault()//do not refresh
        const inputValue = (acceptInputValue.trim()).toLowerCase()//formats value
        //accept
        if (inputValue === 'y' || inputValue === 'yes') {
            setIsAccepted(true)
            if (file) onFileSubmit(file)//submiting file
            return
        }
        //decline
        else if (inputValue === 'n' || inputValue === 'no') {
            setIsAccepted(false)
            setTimeout(() => {setFile(null); setIsAccepted(null)}, 1200)
            updateAcceptInputValue('')
            return
        }
        else {
            updateAcceptInputValue('')
            return
        }
    }

    useEffect(() => {
        if (language === 'pl') {
            document.title = `Visual Log - Importuj plik`
        }
        else {
            document.title = `Visual Log - Import file`
        }
    }, [language])

    return (
        <>
            <div className="w-[100dvw] h-[100dvh] relative overflow-x-hidden pt-20">
                <div className="fixed inset-0 pointer-events-none">
                    <div className="absolute -left-20 -top-20 w-[900px] h-[800px] bg-emerald-600/30 rounded-full blur-[80px]" />
                    <div className="absolute -bottom-20 -right-20 w-[900px] h-[800px] bg-vl-primary/20 rounded-full blur-[80px]" />
                </div>
                <section className="w-full h-full flex items-center justify-center md:p-20 p-8">
                    {!file ? (
                        <div
                            {...getRootProps()}
                            className={`w-full h-full flex flex-col gap-8 items-center justify-center border-2 border-dashed rounded-2xl cursor-pointer transition-all duration-200
                                ${isDragActive
                                    ? 'border-vl-primary bg-white/20'
                                    : 'border-white bg-white/10'
                                }`}
                        >
                            <h1 className="text-vl-primary text-3xl font-sans font-semibold tracking-tighter">{!isDragActive ? t('ana.header') : t('ana.dropHeader')}</h1>
                            <h2 className="text-vl-primary text-2xl font-sans font-semibold text-center">{!isDragActive ? t('ana.subHeader') : ''}</h2>
                            <input {...getInputProps()} />
                        </div>
                    ) : (
                        <div
                            className="w-full h-full p-5 relative z-20 bg-vl-bg rounded-2xl"
                            >
                            <div className="text-white text-lg font-mono flex flex-col">
                                <span className="text-center">{t('ana.fileInfo.header')}</span>

                                <div className="my-5 flex flex-col gap-3">
                                    <span>{t('ana.fileInfo.name') + file.name}</span>
                                    <span>{t('ana.fileInfo.uploaded') + uploadedDate}</span>
                                    <span>{t('ana.fileInfo.size') + `${file.size} Bytes` + ` (${formatFileSize(file.size)})`}</span>
                                    <span>{t('ana.fileInfo.type') + file.type}</span>
                                    <span>{t('ana.fileInfo.last') + new Date(file.lastModified).toLocaleString()}</span>
                                    <span>{t('ana.fileInfo.char') + (fileCharCount === null ? t('ana.fileInfo.undefined') : fileCharCount)}</span>
                                </div>

                                <span>{t('ana.fileInfo.accept')}</span>
                                <form onSubmit={(e) => handleAcceptInput(e)}>
                                    <span className="text-vl-primary">root@VL</span>
                                    :
                                    <span className="text-vl-primary">~</span>
                                    $ 
                                    <input 
                                        type="text" 
                                        name="accept_file" 
                                        onChange={(e) => updateAcceptInputValue(e.target.value)}
                                        value={acceptInputValue}
                                        size={10}
                                        maxLength={10}
                                        className="w-fit text-white mx-5 border-b-1 focus:border-white focus:outline-none mb-5"
                                        autoFocus
                                    />
                                    <button className="hidden" type="submit"></button>
                                </form>
                                {isAccepted === true && (
                                    <span>{t('ana.fileInfo.accepted', {fileName: file.name})}</span>
                                )}
                                {isAccepted === false && (
                                    <span>{t('ana.fileInfo.decline')}</span>
                                )}
                            </div>
                        </div>
                    )}
                </section>
                <div className={`md:hidden bg-vl-surface ${dontFitMenu ? 'fixed' : 'hidden'} w-[100dvw] h-fit top-1/2 left-0 -translate-y-1/2 p-5 flex flex-col items-center gap-5`}>
                    <h2 className="text-center text-orange-600 text-xl font-bold">{t('ana.smallDev.header')}</h2>
                    <p className="text-center text-white">{t('ana.smallDev.content')}</p>
                    <button
                        className="bg-vl-primary/20 rounded-3xl hover:bg-vl-primary/30 cursor-pointer py-4 px-5 font-bold text-white"
                        onClick={() => setFitMenu(false)}>
                        {t('ana.smallDev.ok')}
                    </button>
                </div>
            </div>
        </>
    )
}

export default Analyze