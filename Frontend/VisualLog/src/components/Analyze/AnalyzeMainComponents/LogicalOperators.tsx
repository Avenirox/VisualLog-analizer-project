import { useState, type Dispatch, type SetStateAction } from "react";
import { useLanguage } from "../../../locales/TranslationContext";
import { Plus, X, Trash } from "lucide-react";
import type { textElType } from "../AnalyzeMain";
import { useToast } from "../../Others/Toast";

interface LogicalOperatorsProps {
    rigthMenuState: 'select' | 'quick' | 'operators' | 'filter' | 'inspector' | 'regex' | 'incident' | 'export' | null,
    setRigthMenuState: Dispatch<SetStateAction<'select' | 'quick' | 'operators' | 'filter' | 'inspector' | 'regex' | 'incident' | 'export' | null>>,
    handleFilterOperatorLogicFunctionApply: Function,
    globalAnalyzeSettings: any
    fullRawFileString: string | null,
    setFileText: Dispatch<SetStateAction<textElType[]>>,
    setLines: Dispatch<SetStateAction<string>>,
    TextFile: textElType[],
    clearOperatorsLogicFilters: Function,
}

function LogicalOperators(
    { 
        rigthMenuState, 
        setRigthMenuState,
        handleFilterOperatorLogicFunctionApply,
        globalAnalyzeSettings,
        fullRawFileString,
        setFileText,
        setLines,
        TextFile,
        clearOperatorsLogicFilters,
    }: LogicalOperatorsProps) {

    const {t} = useLanguage()//language
    const {showToast} = useToast()
    const [addOperationLogicMenuOpen, setAddOperationLogicMenuOpen] = useState<boolean>(false)//add operation logic (+) in the logic operation menu
    const [logicOperationInputValue, setLogicOperationInputValue] = useState<string>('')//logic command input state

    //UI elements
    const LOGICALOPERATORS = {
        main: [
            {label: t('ana.rightSideMenu.operators.op.main.AND'), command: "AND"},
            {label: t('ana.rightSideMenu.operators.op.main.OR'), command: 'OR'},
            {label: t('ana.rightSideMenu.operators.op.main.NOT'), command: 'NOT'},
        ],
        phrase: [
            {label: t('ana.rightSideMenu.operators.op.phrase.CON'), command: 'CONTAINS'},
            {label: t('ana.rightSideMenu.operators.op.phrase.EQU'), command: 'EQUALS'},
            {label: t('ana.rightSideMenu.operators.op.phrase.START'), command: 'STARTS_WITH'},
            {label: t('ana.rightSideMenu.operators.op.phrase.END'), command: 'ENDS_WITH'},
        ],
        comparison: [
            {label: t('ana.rightSideMenu.operators.op.var.line'), command: "line"}
        ]
    }

    const TUTORIALELEMENTS = [
        {command: "line CONTAINS x", tuto: t('ana.rightSideMenu.operators.tuto.tuto1')},
        {command: 'line CONTAINS "hello world!"', tuto: t('ana.rightSideMenu.operators.tuto.tuto2')},
        {command: 'NOT line CONTAINS "hello world!"', tuto: t('ana.rightSideMenu.operators.tuto.tuto3')},
        {command: 'line EQUALS "{err} network unreachable!"', tuto: t('ana.rightSideMenu.operators.tuto.tuto4')},
        {command: 'line STARTS_WITH (warn) OR line STARTS_WITH (err)', tuto: t('ana.rightSideMenu.operators.tuto.tuto5')},
        {command: "NOT line ENDS_WITH network", tuto: t('ana.rightSideMenu.operators.tuto.tuto6')}
    ]

    return (
        <div className={`${rigthMenuState === 'operators' ? 'animate-fadeIn block' : 'opacity-0 hidden'}`}>
            <button
                className="absolute top-0 right-0 p-2 cursor-pointer"
                onClick={() => setRigthMenuState(null)}
            >
                <X color="red" size={40} />
            </button>
            <h2 className="text-xl text-vl-primary font-sans p-5 text-center">{t('ana.rightSideMenu.operators.header')}</h2>
            <div className="mt-8 flex flex-col items-center gap-10">
                <h3 className="text-lg text-vl-primary font-mono text-center">{t('ana.rightSideMenu.operators.yourComm')}</h3>
                <textarea
                    className="bg-gray-700 w-full p-2 text-white rounded-xl"
                    value={logicOperationInputValue}
                    onChange={(e) => setLogicOperationInputValue(e.target.value)}>
                </textarea>
                <div className="flex items-center gap-4">
                    <button className="bg-vl-primary p-2 font-bold rounded-lg cursor-pointer hover:shadow-[0_0_8px_2px_var(--color-vl-primary)] transition-shadow duration-300"
                        onClick={() => setAddOperationLogicMenuOpen(true)}>
                        <Plus color="black" size={30} />
                    </button>
                    <button className="bg-vl-primary p-2 font-bold rounded-lg cursor-pointer hover:shadow-[0_0_8px_2px_var(--color-vl-primary)] transition-shadow duration-300"
                        onClick={() => handleFilterOperatorLogicFunctionApply({
                            commandText: logicOperationInputValue,
                            setTextEL: setFileText,
                            textEL: TextFile,
                            showToast: showToast,
                            t: t
                        })}>
                        {t('ana.rightSideMenu.operators.apply')}
                    </button>
                    <button className="bg-vl-primary p-2 font-bold rounded-lg cursor-pointer hover:shadow-[0_0_8px_2px_var(--color-vl-primary)] transition-shadow duration-300"
                        onClick={() => { setLogicOperationInputValue('') }}>
                        <Trash color="black" size={30} />
                    </button>
                </div>
                <button className="bg-vl-primary p-2 font-bold rounded-lg cursor-pointer hover:shadow-[0_0_8px_2px_var(--color-vl-primary)] transition-shadow duration-300"
                    onClick={() => clearOperatorsLogicFilters({
                        setFileText: setFileText, 
                        rawFileText: fullRawFileString, 
                        settings: globalAnalyzeSettings,
                        showToast: showToast,
                        t: t
                    })}>
                    {t('ana.rightSideMenu.operators.clear')}
                </button>
                <div className="flex flex-col items-center gap-6">
                    <h2 className="text-center text-lg font-mono text-vl-primary">{t('ana.rightSideMenu.operators.tuto.header')}</h2>
                    {TUTORIALELEMENTS.map((el:any, index:number) => (
                        <p 
                            key={index}
                            className="font-sans text-vl-primary text-center"
                        >
                        <span 
                            className="font-mono text-white bg-zinc-700 p-1"
                        >
                        {el.command} 
                        </span>
                        ---{el.tuto}
                        </p>
                    ))}
                </div>
            </div>
            <div className={`w-[100dvw] h-[100dvh] top-0 left-0 bg-black/60 flex items-center justify-center ${addOperationLogicMenuOpen === true ? 'fixed' : 'hidden'}`}>
                <div className="min-w-[700px] min-h-[550px] bg-[color-mix(in_srgb,var(--color-vl-secondary)_20%,_black)] rounded-2xl p-8 flex flex-col items-center gap-15">
                    <h2 className="text-center text-2xl text-vl-primary">{t('ana.rightSideMenu.operators.addOp.header')}</h2>
                    <div className="grid grid-cols-3 gap-2">
                        <div className="border-r-2 border-r-vl-primary px-5">
                            <h3 className="text-center text-xl text-vl-primary font-mono mb-5">{t('ana.rightSideMenu.operators.addOp.main')}</h3>
                            <div className="flex flex-col items-center justify-center gap-6">
                                {LOGICALOPERATORS.main.map((el:any, index:number) => (
                                    <button
                                        className="bg-vl-primary p-2 font-bold rounded-lg cursor-pointer hover:shadow-[0_0_8px_2px_var(--color-vl-primary)] transition-shadow duration-300"
                                        key={index}
                                        onClick={() => { setLogicOperationInputValue(prev => prev + ` ${el.command} `); setAddOperationLogicMenuOpen(false) }}>
                                        {el.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="border-r-2 border-r-vl-primary px-5">
                            <h3 className="text-center text-xl text-vl-primary font-mono mb-5">{t('ana.rightSideMenu.operators.addOp.phrase')}</h3>
                            <div className="flex flex-col justify-center gap-6">
                                {LOGICALOPERATORS.phrase.map((el:any, index:number) => (
                                    <button
                                        className="bg-vl-primary p-2 font-bold rounded-lg cursor-pointer hover:shadow-[0_0_8px_2px_var(--color-vl-primary)] transition-shadow duration-300"
                                        key={index}
                                        onClick={() => { setLogicOperationInputValue(prev => prev + ` ${el.command} `); setAddOperationLogicMenuOpen(false) }}>
                                        {el.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="px-5">
                            <h3 className="text-center text-xl text-vl-primary font-mono mb-5">{t('ana.rightSideMenu.operators.addOp.var')}</h3>
                            <div className="flex items-center flex-col gap-6">
                                {LOGICALOPERATORS.comparison.map((el:any, index:number) => (
                                    <button
                                        className={`bg-vl-primary p-2 font-bold rounded-lg cursor-pointer hover:shadow-[0_0_8px_2px_var(--color-vl-primary)] transition-shadow duration-300`}
                                        key={index}
                                        onClick={() => { setLogicOperationInputValue(prev => prev + ` ${el.command} `); setAddOperationLogicMenuOpen(false) }}>
                                        {el.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                    <button
                        className="bg-vl-primary px-6 py-2 font-bold rounded-lg cursor-pointer hover:shadow-[0_0_8px_2px_var(--color-vl-primary)] transition-shadow duration-300"
                        onClick={() => setAddOperationLogicMenuOpen(false)}>
                        {t('ana.rightSideMenu.operators.cancel')}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default LogicalOperators