import { useSearchParams } from "react-router-dom";
import AnalyzeUploadStep from "../components/Analyze/UploadAnalyzeStep";
import Navbar from "../components/Others/Navbar";
import { useState } from "react";
import AnalyzeMain from "../components/Analyze/AnalyzeMain";
import { ToastProvider } from "../components/Others/Toast";

function AnalyzePage() {
    const [file, setFile] = useState<File | null>(null)//file uploaded from AnalyzeUploadStep
    const [currentStep, setCurrentStep] = useState<number>(0)

    return (
        <>
            <Navbar />

            {currentStep === 0 &&
                <AnalyzeUploadStep onFileSubmit={(file) => {setFile(file); setCurrentStep(1)}} />
            }
            {currentStep === 1 &&
                <ToastProvider>
                    <AnalyzeMain fileElement={file}/>
                </ToastProvider>
            }
        </>
    )
}

export default AnalyzePage