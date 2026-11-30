import type { LucideIcon } from "lucide-react";
import { createContext, useCallback, useContext, useState } from "react";

type ToastType = 'success' | 'warn' | 'info' | 'err'

interface ToastContent {
    id: number
    header: string,
    text: string,
    type: ToastType,
    icon: LucideIcon,
    isClosing: boolean
}

interface ToastContextType {
    showToast: (header: string, text: string, type: ToastType, icon: LucideIcon) => void
}

const ToastConext = createContext<ToastContextType | undefined>(undefined);

export const ToastProvider: React.FC<{children: React.ReactNode}> = ({ children }) => {
    const [toasts, setToasts] = useState<ToastContent[]>([]);

    const removeToast = useCallback((id: number) => {
        setToasts(prev => 
            prev.map(t => t.id === id ? {...t, isClosing: true } : t)
        )

        setTimeout(() => {
            setToasts(prev => prev.filter(t => t.id !== id))
        }, 500);
    }, [])

    const showToast = useCallback((header: string, text: string, type: ToastType = 'success', icon: LucideIcon) => {
        const id = Date.now();
        setToasts(prev => [...prev, {header, id, text, type, icon, isClosing: false}]);

        setTimeout(() => {
            removeToast(id)
        }, 3000);
    }, [])

    return (
        <ToastConext.Provider value={{ showToast }}>
            {children}
                <div className="fixed md:bottom-5 md:left-5 top-5 left-5 z-50 flex flex-col gap-3">
                    {toasts.map(toast => (
                        <div
                            key={toast.id}
                            onClick={() => removeToast(toast.id)}
                            className={`flex flex-col gap-2 rounded-xl bg-vl-surface border-2 transition-all duration-500 p-5 ease-out
                                ${toast.type === 'success' 
                                    ? 'border-green-400 text-green-400' 
                                    : toast.type === 'warn' ? 'border-orange-400 text-orange-400' 
                                    : toast.type === 'info' ? 'border-blue-400 text-blue-400' 
                                    : toast.type === 'err' ? 'border-red-400 text-red-400' 
                                    : 'border-black text-white'
                                }
                                ${toast.isClosing ? '-translate-x-full opacity-0' : 'animate-slide-in translate-x-0 opacity-100'}`
                            }
                            >
                            <span 
                                className={`text-xl font-mono flex items-center gap-4`}>
                                <toast.icon/>
                                {toast.type === 'success' ? '[SUCCESS] '
                                    : toast.type === 'warn' ? '[WARN] '
                                    : toast.type === 'info' ? '[INFO] '
                                    : toast.type === 'err' ? '[ERR] '
                                    : ''
                                }
                                {toast.header}
                            </span>
                            <span className="text-white">{toast.text}</span>
                        </div>
                    ))}
                </div>
        </ToastConext.Provider>
    )
}

export const useToast = () => {
    const context = useContext(ToastConext)
    if (!context) {
        throw new Error('Context error!');
    }
    return context
}