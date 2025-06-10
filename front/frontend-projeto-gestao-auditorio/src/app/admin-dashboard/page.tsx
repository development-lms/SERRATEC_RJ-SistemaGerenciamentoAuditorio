'use client';

import React, { useState, useEffect } from 'react';
import {
    CirclePlus,
    Moon,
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

const NavItem = ({ icon, label }: { icon: React.ReactNode; label: string }) => (
    <div className="flex flex-col items-center gap-1 cursor-pointer group">
        <div className="text-black dark:text-white group-hover:text-verde-t2m transition-colors">
            {icon}
        </div>
        <span className="text-sm font-medium text-black dark:text-white group-hover:text-verde-t2m transition-colors">
            {label}
        </span>
    </div>
);

const Card = ({ icon, label }: { icon: React.ReactNode; label: string }) => (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-lg p-6 flex flex-col items-center justify-center cursor-pointer group transition">
        <div className="text-5xl text-black dark:text-white group-hover:text-verde-t2m transition-colors mb-4">
            {icon}
        </div>
        <div className="text-xl text-black dark:text-white group-hover:text-verde-t2m transition-colors">
            {label}
        </div>
    </div>
);

export default function AdminDashboard() {
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [darkMode, setDarkMode] = useState(false);

    useEffect(() => {
        document.documentElement.classList.toggle('dark', darkMode);
    }, [darkMode]);

    const toggleSidebar = () => setSidebarCollapsed(prev => !prev);
    const toggleDarkMode = () => setDarkMode(prev => !prev);

    return (
        <div className="flex flex-col min-h-screen bg-gray-100 dark:bg-gray-900 text-black dark:text-white transition-colors duration-300">
            {/* Layout principal */}
            <div className="flex flex-1 transition-all duration-300">
                {/* Sidebar */}
                <aside
                    className={`bg-verde-t2m dark:bg-gray-800 ${sidebarCollapsed ? 'w-16' : 'w-64'} p-6 flex flex-col items-center relative transition-all duration-300 ease-in-out`}
                >
                    <button onClick={toggleSidebar} className="absolute top-4 right-4 hover:scale-110 transition">
                        <Menu size={28} />
                    </button>

                    <div className="flex items-center mb-8 transition-opacity duration-300">
                        {!sidebarCollapsed && (
                            <img
                                src={darkMode ? '/img/logot2m(dark).png' : '/img/logot2m(2).png'}
                                alt="T2M logo"
                                className="h-28 mr-2"
                            />
                        )}
                    </div>

                    {!sidebarCollapsed && (
                        <>
                            <h2 className="text-xl font-bold mb-2">Olá, administrador!</h2>
                            <p className="mb-4">Seja bem-vindo ao ambiente virtual da T2M!</p>
                            <p>Saiba mais sobre nossas ferramentas e confira as novidades da página inicial.</p>
                        </>
                    )}
                </aside>

                {/* Conteúdo principal */}
                <main className="flex-1 bg-gray-200 dark:bg-gray-900 p-8 transition-all duration-300">
                    {/* Navbar */}
                    <div className="flex justify-between items-center gap-5 mb-8">
                        <NavItem icon={<LayoutGrid size={24} strokeWidth={1.5} />} label="Entrar" />
                        <NavItem icon={<User size={24} strokeWidth={1.5} />} label="Perfil" />
                        <NavItem icon={<Settings size={24} strokeWidth={1.5} />} label="Sistema" />
                        <NavItem icon={<Building size={24} strokeWidth={1.5} />} label="Auditórios" />
                        <NavItem icon={<ScreenShare size={24} strokeWidth={1.5} />} label="Salas de reunião" />
                        <NavItem icon={<Box size={24} strokeWidth={1.5} />} label="Coworking" />
                        <NavItem icon={<LogOut size={24} strokeWidth={1.5} />} label="Sair" />
                    </div>

                    {/* Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                        <Card icon={<Building2 className="w-10 h-10 text-black dark:text-white group-hover:text-verde-t2m transition-colors" />} label="Empresas cadastradas" />
                        <Card icon={<FolderPlus className="w-10 h-10 text-black dark:text-white group-hover:text-verde-t2m transition-colors" />} label="Cadastrar empresas" />
                        <Card icon={<UserPlus className="w-10 h-10 text-black dark:text-white group-hover:text-verde-t2m transition-colors" />} label="Cadastrar gestor" />
                        <Card icon={<MapPlus className="w-10 h-10 text-black dark:text-white group-hover:text-verde-t2m transition-colors" />} label="Cadastrar espaços" />
                        <Card icon={<LayoutPanelLeft className="w-10 h-10 text-black dark:text-white group-hover:text-verde-t2m transition-colors" />} label="Espaços cadastrados" />
                        <Card icon={<FileText className="w-10 h-10 text-black dark:text-white group-hover:text-verde-t2m transition-colors" />} label="Relatórios" />
                    </div>
                </main>
            </div>
        </div>
    );
}
