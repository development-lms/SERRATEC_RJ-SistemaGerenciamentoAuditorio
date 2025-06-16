'use client';

import React, { useState, useEffect } from 'react';
import {
    Moon,
    Menu,
    LayoutGrid,
    User,
    Settings,
    Building,
    ScreenShare,
    Box,
    LogOut,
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

// Lista de espaços cadastrados
const espacos = [
    {
        id: 1,
        nome: 'Coworking A',
        tipo: 'Coworking',
        capacidade: 15,
        localizacao: 'Andar X - Sala Y',
        cor: 'bg-green-500',
    },
    {
        id: 2,
        nome: 'Auditório Master',
        tipo: 'Auditório',
        capacidade: 100,
        localizacao: 'Térreo - Sala Y',
        cor: 'bg-blue-500',
    },
    {
        id: 3,
        nome: 'Sala Reunião Omega',
        tipo: 'Sala de Reunião',
        capacidade: 8,
        localizacao: 'Andar X - Sala Y',
        cor: 'bg-purple-600',
    },
    {
        id: 4,
        nome: 'Coworking Beta',
        tipo: 'Coworking',
        capacidade: 10,
        localizacao: 'Andar X - Sala Y',
        cor: 'bg-orange-500',
    },
    {
        id: 5,
        nome: 'Auditório Plus',
        tipo: 'Auditório',
        capacidade: 150,
        localizacao: 'Subsolo - Sala B',
        cor: 'bg-blue-800',
    },
    {
        id: 6,
        nome: 'Sala Reunião Delta',
        tipo: 'Sala de Reunião',
        capacidade: 6,
        localizacao: 'Andar 2 - Sala 202',
        cor: 'bg-pink-600',
    },
];

export default function AdminDashboard() {
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [darkMode, setDarkMode] = useState(false);
    const [filtro, setFiltro] = useState('Coworking');

    useEffect(() => {
        document.documentElement.classList.toggle('dark', darkMode);
    }, [darkMode]);

    const toggleSidebar = () => setSidebarCollapsed(prev => !prev);
    const toggleDarkMode = () => setDarkMode(prev => !prev);

    const espacosFiltrados = espacos.filter(
        (espaco) => espaco.tipo === filtro
    );

    return (
        <div className="flex flex-col min-h-screen bg-gray-100 dark:bg-gray-900 text-black dark:text-white transition-colors duration-300">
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
                            <h2 className="text-xl font-bold mb-2">
                                Olá, administrador!
                            </h2>
                            <p className="mb-4">
                                Seja bem-vindo ao ambiente virtual da T2M!
                            </p>
                            <p>
                                Selecione um espaço para visualizar os
                                cadastrados.
                            </p>
                        </>
                    )}

                    <div className="absolute bottom-4">
                        <button
                            onClick={toggleDarkMode}
                            className="p-2 rounded-full hover:bg-black/20 dark:hover:bg-white/20 transition"
                        >
                            <Moon size={24} />
                        </button>
                    </div>
                </aside>

                {/* Main content */}
                <main className="flex-1 bg-gray-200 dark:bg-gray-900 p-8 transition-all duration-300">
                    {/* Navbar Superior */}
                    <div className="flex justify-between items-center gap-5 mb-8">
                        <NavItem
                            icon={<LayoutGrid size={24} strokeWidth={1.5} />}
                            label="Entrar"
                        />
                        <NavItem
                            icon={<User size={24} strokeWidth={1.5} />}
                            label="Perfil"
                        />
                        <NavItem
                            icon={<Settings size={24} strokeWidth={1.5} />}
                            label="Sistema"
                        />
                        <NavItem
                            icon={<Building size={24} strokeWidth={1.5} />}
                            label="Auditórios"
                        />
                        <NavItem
                            icon={<ScreenShare size={24} strokeWidth={1.5} />}
                            label="Salas de reunião"
                        />
                        <NavItem
                            icon={<Box size={24} strokeWidth={1.5} />}
                            label="Coworking"
                        />
                        <NavItem
                            icon={<LogOut size={24} strokeWidth={1.5} />}
                            label="Sair"
                        />
                    </div>

                    {/* Conteúdo Principal */}
                    <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-md">
                        <h1 className="text-2xl font-bold mb-6 text-center">
                            Espaços Cadastrados - {filtro}
                        </h1>

                        {/* Filtro de Tipo */}
                        <div className="flex justify-center gap-4 mb-6">
                            {['Coworking', 'Auditório', 'Sala de Reunião'].map(
                                (tipo) => (
                                    <button
                                        key={tipo}
                                        onClick={() => setFiltro(tipo)}
                                        className={`px-4 py-2 rounded-full border ${
                                            filtro === tipo
                                                ? 'bg-verde-t2m text-white'
                                                : 'bg-white dark:bg-black text-black dark:text-white'
                                        } hover:scale-105 transition`}
                                    >
                                        {tipo}
                                    </button>
                                )
                            )}
                        </div>

                        {/* Grid dos Espaços */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {espacosFiltrados.map((espaco) => (
                                <div
                                    key={espaco.id}
                                    className={`rounded-2xl p-6 shadow-md ${
                                        darkMode ? 'bg-black' : espaco.cor
                                    } text-white flex flex-col gap-4 transition-colors duration-300`}
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="h-16 w-16 rounded-full bg-white flex items-center justify-center text-black font-bold text-lg">
                                            {espaco.tipo.charAt(0)}
                                        </div>
                                        <div>
                                            <h2 className="text-xl font-bold">
                                                {espaco.nome}
                                            </h2>
                                            <p className="text-sm">
                                                {espaco.localizacao}
                                            </p>
                                        </div>
                                    </div>

                                    <div>
                                        <p>
                                            <span className="font-semibold">
                                                Capacidade:
                                            </span>{' '}
                                            {espaco.capacidade} pessoas
                                        </p>
                                        <p>
                                            <span className="font-semibold">
                                                Tipo:
                                            </span>{' '}
                                            {espaco.tipo}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}
