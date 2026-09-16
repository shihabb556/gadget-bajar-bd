'use client';

import { useEffect, useRef } from 'react';
import { X, AlertTriangle, CheckCircle, XCircle, Info } from 'lucide-react';

type ModalVariant = 'info' | 'success' | 'error' | 'warning' | 'confirm';

interface ModalAction {
    label: string;
    onClick: () => void;
    variant?: 'primary' | 'danger' | 'ghost';
    disabled?: boolean;
}

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title?: string;
    children?: React.ReactNode;
    variant?: ModalVariant;
    message?: string;
    actions?: ModalAction[];
    maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
}

const variantConfig: Record<ModalVariant, {
    icon: React.ReactNode;
    iconBg: string;
    titleColor: string;
    headerGradient: string;
}> = {
    info: {
        icon: <Info className="w-6 h-6 text-primary" />,
        iconBg: 'bg-primary-light',
        titleColor: 'text-primary',
        headerGradient: 'from-primary-light to-white',
    },
    success: {
        icon: <CheckCircle className="w-6 h-6 text-success" />,
        iconBg: 'bg-success-soft',
        titleColor: 'text-success',
        headerGradient: 'from-success-soft to-white',
    },
    error: {
        icon: <XCircle className="w-6 h-6 text-error" />,
        iconBg: 'bg-error-soft',
        titleColor: 'text-error',
        headerGradient: 'from-error-soft to-white',
    },
    warning: {
        icon: <AlertTriangle className="w-6 h-6 text-primary" />,
        iconBg: 'bg-primary-soft',
        titleColor: 'text-primary',
        headerGradient: 'from-primary-soft to-white',
    },
    confirm: {
        icon: <AlertTriangle className="w-6 h-6 text-primary" />,
        iconBg: 'bg-primary-light',
        titleColor: 'text-primary',
        headerGradient: 'from-primary-light to-white',
    },
};

const maxWidthMap = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
    '2xl': 'max-w-2xl',
};

export default function Modal({
    isOpen,
    onClose,
    title,
    children,
    variant = 'info',
    message,
    actions,
    maxWidth = 'md',
}: ModalProps) {
    const overlayRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [isOpen]);

    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        if (isOpen) window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    const config = variantConfig[variant];

    const handleOverlayClick = (e: React.MouseEvent) => {
        if (e.target === overlayRef.current) onClose();
    };

    return (
        <div
            ref={overlayRef}
            onClick={handleOverlayClick}
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
            style={{
                backgroundColor: 'rgba(15, 23, 42, 0.6)',
                backdropFilter: 'blur(4px)',
                animation: 'fadeIn 0.15s ease-out',
            }}
        >
            <style>{`
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                @keyframes slideUp {
                    from { opacity: 0; transform: translateY(20px) scale(0.97); }
                    to { opacity: 1; transform: translateY(0) scale(1); }
                }
            `}</style>

            <div
                className={`relative bg-white max-h-[calc(100vh-8rem)] overflow-y-auto rounded-2xl shadow-2xl w-full ${maxWidthMap[maxWidth]} overflow-hidden border border-gray-100`}
                style={{ animation: 'slideUp 0.2s ease-out' }}
            >
                {/* Header */}
                <div className={`bg-gradient-to-r ${config.headerGradient} px-6 py-5 flex items-start gap-4`}>
                    <div className={`flex-shrink-0 w-10 h-10 rounded-full ${config.iconBg} flex items-center justify-center`}>
                        {config.icon}
                    </div>
                    <div className="flex-1 min-w-0 mt-2">
                        {title && (
                            <h3 className={`text-base font-bold ${config.titleColor} leading-tight`}>
                                {title}
                            </h3>
                        )}
                        {message && (
                            <p className="mt-1 text-sm text-gray-600 leading-relaxed whitespace-pre-line">
                                {message}
                            </p>
                        )}
                    </div>
                    <button
                        onClick={onClose}
                        className="flex-shrink-0 w-8 h-8 rounded-full bg-white/60 hover:bg-white flex items-center justify-center text-gray-400 hover:text-gray-600 transition-all"
                    >
                        <X className="w-4 h-4" />
                    </button>
                </div>

                {/* Body */}
                {children && (
                    <div className="px-6 py-5 text-sm text-gray-700">
                        {children}
                    </div>
                )}

                {/* Actions */}
                {actions && actions.length > 0 && (
                    <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3">
                        {actions.map((action, idx) => (
                            <button
                                key={idx}
                                onClick={action.onClick}
                                disabled={action.disabled}
                                className={`px-4 py-2 rounded-lg cursor-pointer text-sm font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed ${action.variant === 'danger'
                                    ? 'bg-error hover:bg-error/90 text-white focus:ring-error'
                                    : action.variant === 'ghost'
                                        ? 'bg-white hover:bg-gray-100 text-text border-2 border-line focus:ring-line'
                                        : 'bg-primary hover:bg-primary-dark text-white focus:ring-primary'
                                    }`}
                            >
                                {action.label}
                            </button>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
