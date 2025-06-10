'use client';

import React, { useState, useEffect } from 'react';
import {
    CirclePlus,
    Moon,
    Volume2,
    Languages,
    Menu,
    LayoutGrid,
    User,
    Settings,
    Building,
    ScreenShare,
    Box,
    LogOut,
    Building2,
    UserPlus,
    FileText,
    LayoutPanelLeft,
    FolderPlus,
    MapPlus,
} from 'lucide-react';
import AccessibilityButton from '@/components/ui/acessibilitybuttom';

type NavItemProps = {
    icon: React.ReactNode;
    label: string;
    darkMode: boolean;
};

const NavItem: React.FC<NavItemProps> = ({ icon, label }) => {
    return (
        <div className="flex flex-col items-center gap-1 cursor-pointer group">
            <div className="text-black dark:text-white group-hover:text-verde-t2m dark:group-hover:text-verde-t2m transition-colors">
                {icon}
            </div>
            <span className="text-sm font-medium text-black dark:text-white group-hover:text-verde-t2m dark:group-hover:text-verde-t2m transition-colors">
                {label}
            </span>
        </div>
    );
};

type CardProps = {
    icon: React.ReactNode;
    label: string;
};

const Card: React.FC<CardProps> = ({ icon, label }) => {
    return (
        <div
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-lg p-6 flex flex-col items-center justify-center cursor-pointer group transition"
            data-speak
        >
            <div className="text-5xl text-black dark:text-white group-hover:text-verde-t2m dark:group-hover:text-verde-t2m transition-colors mb-4">
                {icon}
            </div>
            <div className="text-xl text-black dark:text-white group-hover:text-verde-t2m dark:group-hover:text-verde-t2m transition-colors">
                {label}
            </div>
        </div>
    );
};

export default function AdminDashboard() {
    const [fontSize, setFontSize] = useState(16);
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [darkMode, setDarkMode] = useState(false);
    const [readingEnabled, setReadingEnabled] = useState(false);

    const increaseFont = () => {
        setFontSize((prev) => (prev < 24 ? prev + 2 : prev));
    };

    const decreaseFont = () => {
        setFontSize((prev) => (prev > 12 ? prev - 2 : prev));
    };

    useEffect(() => {
        document.documentElement.style.fontSize = `${fontSize}px`;
    }, [fontSize]);

    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [darkMode]);

    const toggleSidebar = () => {
        setSidebarCollapsed(!sidebarCollapsed);
    };

    const toggleDarkMode = () => {
        setDarkMode(!darkMode);
    };

    const toggleReading = () => {
        setReadingEnabled(!readingEnabled);
        if (readingEnabled) {
            window.speechSynthesis.cancel();
        }
    };

    const handleSpeak = (text: string) => {
        window.speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'pt-BR';
        utterance.rate = 1;
        utterance.pitch = 1;

        window.speechSynthesis.speak(utterance);
    };

    useEffect(() => {
        if (readingEnabled) {
            const handleMouseOver = (event: MouseEvent) => {
                const target = event.target as HTMLElement;
                if (
                    target.closest(
                        'p, span, h1, h2, h3, h4, button, a, div[data-speak]',
                    )
                ) {
                    const text = target.textContent?.trim();
                    if (text) {
                        handleSpeak(text);
                    }
                }
            };

            const handleMouseOut = () => {
                window.speechSynthesis.cancel();
            };

            document.addEventListener('mouseover', handleMouseOver);
            document.addEventListener('mouseout', handleMouseOut);

            return () => {
                document.removeEventListener('mouseover', handleMouseOver);
                document.removeEventListener('mouseout', handleMouseOut);
            };
        } else {
            window.speechSynthesis.cancel();
        }
    }, [readingEnabled]);

    return (
        <div className="flex flex-col min-h-screen bg-gray-100 dark:bg-gray-900 text-black dark:text-white transition-colors duration-300">
            {/* Header */}
            <header className="flex items-center justify-start gap-4 bg-verde-t2m px-6 py-2 dark:bg-gray-800 transition-colors duration-300">
                <button className="flex items-center gap-2 bg-white text-verde-t2m px-3 py-1 rounded-full hover:bg-teal-50 transition">
                    <CirclePlus size={16} />
                    <span className="text-sm font-medium">Contraste</span>
                </button>
                <button
                    onClick={toggleDarkMode}
                    className="text-white hover:scale-110 transition"
                >
                    <Moon size={16} />
                </button>

                <button
                    onClick={toggleReading}
                    className={`text-white hover:scale-110 transition ${
                        readingEnabled ? 'bg-green-600 px-2 py-1 rounded' : ''
                    }`}
                >
                    <Volume2 size={16} />
                </button>

                <button className="text-white hover:scale-110 transition">
                    <Languages size={16} />
                </button>

                {/* Controle de Fonte */}
                <div className="flex items-center gap-2 ml-6">
                    <button
                        onClick={decreaseFont}
                        className="text-white hover:scale-110 transition"
                        aria-label="Diminuir fonte"
                    >
                        <span className="text-sm">A-</span>
                    </button>

                    <div className="w-16 h-px bg-white relative">
                        <div className="absolute left-1/2 -translate-x-1/2 w-1 h-4 bg-white rounded-full" />
                    </div>

                    <button
                        onClick={increaseFont}
                        className="text-white hover:scale-110 transition"
                        aria-label="Aumentar fonte"
                    >
                        <span className="text-lg font-bold">A+</span>
                    </button>
                </div>
            </header>

            <AccessibilityButton />

            {/* Layout principal */}
            <div className="flex flex-1 transition-all duration-300">
                {/* Sidebar */}
                <aside
                    className={`bg-verde-t2m dark:bg-gray-800 ${
                        sidebarCollapsed ? 'w-16' : 'w-64'
                    } p-6 flex flex-col items-center relative transition-all duration-300 ease-in-out`}
                >
                    <button
                        onClick={toggleSidebar}
                        className="absolute top-4 right-4 hover:scale-110 transition"
                    >
                        <Menu size={28} />
                    </button>

                    <div className="flex items-center mb-8 transition-opacity duration-300">
                        {!sidebarCollapsed && (
                            <img
                                src={
                                    darkMode
                                        ? '/img/logot2m(dark).png'
                                        : '/img/logot2m(2).png'
                                }
                                alt="T2M logo"
                                className="h-28 mr-2"
                            />
                        )}
                    </div>

                    {!sidebarCollapsed && (
                        <>
                            <h2 className="text-xl font-bold mb-2 text-black dark:text-white">
                                Olá, administrador!
                            </h2>
                            <p className="mb-4 text-black dark:text-white">
                                Seja bem-vindo ao ambiente virtual da T2M!
                            </p>
                            <p className="text-black dark:text-white">
                                Saiba mais sobre nossas ferramentas e confira as
                                novidades da página inicial.
                            </p>
                        </>
                    )}
                </aside>

                {/* Conteúdo principal */}
                <main className="flex-1 bg-gray-200 dark:bg-gray-900 p-8 transition-all duration-300">
                    {/* Navbar */}
                    <div className="flex justify-between items-center gap-5 mb-8">
                        <NavItem
                            icon={<LayoutGrid size={24} strokeWidth={1.5} />}
                            label="Entrar"
                            darkMode={darkMode}
                        />
                        <NavItem
                            icon={<User size={24} strokeWidth={1.5} />}
                            label="Perfil"
                            darkMode={darkMode}
                        />
                        <NavItem
                            icon={<Settings size={24} strokeWidth={1.5} />}
                            label="Sistema"
                            darkMode={darkMode}
                        />
                        <NavItem
                            icon={<Building size={24} strokeWidth={1.5} />}
                            label="Auditórios"
                            darkMode={darkMode}
                        />
                        <NavItem
                            icon={<ScreenShare size={24} strokeWidth={1.5} />}
                            label="Salas de reunião"
                            darkMode={darkMode}
                        />
                        <NavItem
                            icon={<Box size={24} strokeWidth={1.5} />}
                            label="Coworking"
                            darkMode={darkMode}
                        />
                        <NavItem
                            icon={<LogOut size={24} strokeWidth={1.5} />}
                            label="Sair"
                            darkMode={darkMode}
                        />
                    </div>

                    {/* Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                        <Card
                            icon={
                                <Building2 className="w-10 h-10 text-black dark:text-white group-hover:text-verde-t2m dark:group-hover:text-verde-t2m transition-colors" />
                            }
                            label="Empresas cadastradas"
                        />
                        <Card
                            icon={
                                <FolderPlus className="w-10 h-10 text-black dark:text-white group-hover:text-verde-t2m dark:group-hover:text-verde-t2m transition-colors" />
                            }
                            label="Cadastrar empresas"
                        />
                        <Card
                            icon={
                                <UserPlus className="w-10 h-10 text-black dark:text-white group-hover:text-verde-t2m dark:group-hover:text-verde-t2m transition-colors" />
                            }
                            label="Cadastrar gestor"
                        />
                        <Card
                            icon={
                                <MapPlus className="w-10 h-10 text-black dark:text-white group-hover:text-verde-t2m dark:group-hover:text-verde-t2m transition-colors" />
                            }
                            label="Cadastrar espaços"
                        />
                        <Card
                            icon={
                                <LayoutPanelLeft className="w-10 h-10 text-black dark:text-white group-hover:text-verde-t2m dark:group-hover:text-verde-t2m transition-colors" />
                            }
                            label="Espaços cadastrados"
                        />
                        <Card
                            icon={
                                <FileText className="w-10 h-10 text-black dark:text-white group-hover:text-verde-t2m dark:group-hover:text-verde-t2m transition-colors" />
                            }
                            label="Relatórios"
                        />
                    </div>
                </main>
            </div>
        </div>
    );
}
