'use client';

import React, { useEffect, useState } from 'react';
import { Moon, Volume2, Languages } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export interface AccessibilityBarProps {
    fontSize: number;
    darkMode: boolean;
    readingEnabled: boolean;
    onIncreaseFont: () => void;
    onDecreaseFont: () => void;
    onToggleDark: () => void;
    onToggleReading: () => void;
    onLogoChange?: (dark: boolean) => void;
}

const AccessibilityBar: React.FC<AccessibilityBarProps> = ({
    fontSize,
    darkMode,
    readingEnabled,
    onIncreaseFont,
    onDecreaseFont,
    onToggleDark,
    onToggleReading,
    onLogoChange
}) => {
    const { i18n: i18nextInstance } = useTranslation();
    const [showLanguages, setShowLanguages] = useState(false);

    // Trocar logo ao ativar modo escuro
    useEffect(() => {
        onLogoChange?.(darkMode);
    }, [darkMode, onLogoChange]);

    // Leitura por voz ao passar o mouse
    useEffect(() => {
        const handleMouseOver = (e: MouseEvent) => {
            if (!readingEnabled) return;
            const target = e.target as HTMLElement;
            if (target && target.innerText && target.innerText.trim().length > 0) {
                const utterance = new SpeechSynthesisUtterance(target.innerText);
                window.speechSynthesis.cancel();
                window.speechSynthesis.speak(utterance);
            }
        };

        if (readingEnabled) {
            document.body.addEventListener('mouseover', handleMouseOver);
        } else {
            document.body.removeEventListener('mouseover', handleMouseOver);
        }

        return () => {
            document.body.removeEventListener('mouseover', handleMouseOver);
        };
    }, [readingEnabled]);

    const changeLanguage = (lng: string) => {
        i18nextInstance.changeLanguage(lng);
        setShowLanguages(false);
    };

    return (
        <header className="flex items-center justify-start gap-4 bg-blue-500 px-6 py-2 dark:bg-gray-800 text-white relative z-50">
            <button
                onClick={() => {
                    onToggleDark();
                }}
                className="hover:scale-110 transition"
                title="Modo escuro"
            >
                <Moon size={16} />
            </button>

            <button
                onClick={onToggleReading}
                className={`hover:scale-110 transition ${readingEnabled ? 'bg-green-600 px-2 py-1 rounded' : ''}`}
                title="Leitura por voz"
            >
                <Volume2 size={16} />
            </button>

            <div className="relative">
                <button
                    onClick={() => setShowLanguages(!showLanguages)}
                    className="hover:scale-110 transition"
                    title="Idiomas"
                >
                    <Languages size={16} />
                </button>
                {showLanguages && (
                    <div className="absolute top-10 left-0 bg-white text-black rounded shadow z-50">
                        {['pt', 'en', 'es', 'fr', 'de', 'it'].map((lng) => (
                            <button
                                key={lng}
                                onClick={() => changeLanguage(lng)}
                                className="block px-4 py-2 hover:bg-gray-200 w-full text-left"
                            >
                                {lng.toUpperCase()}
                            </button>
                        ))}
                    </div>
                )}
            </div>

            <div className="flex items-center gap-2 ml-6">
                <button
                    onClick={onDecreaseFont}
                    className="hover:scale-110 transition"
                    aria-label="Diminuir fonte"
                >
                    <span className="text-sm">A-</span>
                </button>
                <div className="w-16 h-px bg-white relative">
                    <div className="absolute left-1/2 -translate-x-1/2 w-1 h-4 bg-white rounded-full" />
                </div>
                <button
                    onClick={onIncreaseFont}
                    className="hover:scale-110 transition"
                    aria-label="Aumentar fonte"
                >
                    <span className="text-lg font-bold">A+</span>
                </button>
            </div>
        </header>
    );
};

export default AccessibilityBar;
