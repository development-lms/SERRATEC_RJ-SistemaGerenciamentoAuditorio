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

export default function AdminDashboard() {
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [darkMode, setDarkMode] = useState(false);
    const [tipoEspaco, setTipoEspaco] = useState('Sala de reunião');

    useEffect(() => {
        document.documentElement.classList.toggle('dark', darkMode);
    }, [darkMode]);

    const toggleSidebar = () => setSidebarCollapsed((prev) => !prev);
    const toggleDarkMode = () => setDarkMode((prev) => !prev);

    return (
        <div className="flex flex-col min-h-screen bg-gray-100 dark:bg-gray-900 text-black dark:text-white transition-colors duration-300">
            <div className="flex flex-1 transition-all duration-300">
                <aside
                    className={`bg-verde-t2m dark:bg-gray-800 ${sidebarCollapsed ? 'w-16' : 'w-64'} p-6 flex flex-col items-center relative transition-all duration-300 ease-in-out`}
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
                                Saiba mais sobre nossas ferramentas e confira as
                                novidades da página inicial.
                            </p>
                        </>
                    )}
                </aside>

                <main className="flex-1 bg-gray-200 dark:bg-gray-900 p-8 transition-all duration-300">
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

                    <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-md max-w-3xl mx-auto">
                        <h1 className="text-2xl font-bold mb-6 text-center">
                            Cadastro de Espaço
                        </h1>

                        <div className="flex flex-col gap-4">
                            <label className="font-medium">
                                Selecione o tipo de espaço:
                                <select
                                    value={tipoEspaco}
                                    onChange={(e) =>
                                        setTipoEspaco(e.target.value)
                                    }
                                    className="mt-1 w-full p-2 border border-gray-300 dark:border-gray-700 rounded-lg dark:bg-gray-900 dark:text-white"
                                >
                                    <option>Sala de reunião</option>
                                    <option>Coworking</option>
                                    <option>Auditório</option>
                                </select>
                            </label>

                            <label className="font-medium">
                                Nome da sala:
                                <input
                                    type="text"
                                    placeholder="Digite o nome"
                                    className="mt-1 w-full p-2 border border-gray-300 dark:border-gray-700 rounded-lg dark:bg-gray-900 dark:text-white"
                                />
                            </label>

                            <label className="font-medium">
                                Capacidade:
                                <input
                                    type="number"
                                    min="0"
                                    placeholder="Ex: 20 pessoas"
                                    className="mt-1 w-full p-2 border border-gray-300 dark:border-gray-700 rounded-lg dark:bg-gray-900 dark:text-white"
                                />
                            </label>

                            <label className="font-medium">
                                Localização:
                                <input
                                    type="text"
                                    placeholder="Ex: 3º andar, Sala 305"
                                    className="mt-1 w-full p-2 border border-gray-300 dark:border-gray-700 rounded-lg dark:bg-gray-900 dark:text-white"
                                />
                            </label>

                            <label className="font-medium">
                                Horário de funcionamento:
                                <input
                                    type="text"
                                    placeholder="Ex: 08h às 18h"
                                    className="mt-1 w-full p-2 border border-gray-300 dark:border-gray-700 rounded-lg dark:bg-gray-900 dark:text-white"
                                />
                            </label>

                            <label className="font-medium">
                                Fotos (URLs das imagens):
                                <input
                                    type="text"
                                    placeholder="Digite as URLs separadas por vírgula"
                                    className="mt-1 w-full p-2 border border-gray-300 dark:border-gray-700 rounded-lg dark:bg-gray-900 dark:text-white"
                                />
                            </label>

                            <label className="font-medium">
                                Disponibilidade de horário para a reserva:
                                <input
                                    type="text"
                                    placeholder="Ex: Segunda a Sexta, das 08h às 18h"
                                    className="mt-1 w-full p-2 border border-gray-300 dark:border-gray-700 rounded-lg dark:bg-gray-900 dark:text-white"
                                />
                            </label>

                            <label className="font-medium">
                                Equipamentos:
                                <input
                                    type="text"
                                    placeholder="Ex: Projetor, TV, Lousa"
                                    className="mt-1 w-full p-2 border border-gray-300 dark:border-gray-700 rounded-lg dark:bg-gray-900 dark:text-white"
                                />
                            </label>

                            <label className="font-medium">
                                Serviços disponíveis:
                                <input
                                    type="text"
                                    placeholder="Ex: Café, Wi-Fi, Impressão"
                                    className="mt-1 w-full p-2 border border-gray-300 dark:border-gray-700 rounded-lg dark:bg-gray-900 dark:text-white"
                                />
                            </label>

                            <label className="font-medium">
                                Divisões do espaço:
                                <input
                                    type="text"
                                    placeholder="Ex: 3 salas, 1 copa"
                                    className="mt-1 w-full p-2 border border-gray-300 dark:border-gray-700 rounded-lg dark:bg-gray-900 dark:text-white"
                                />
                            </label>

                            <button className="mt-6 bg-verde-t2m text-white py-2 px-4 rounded-lg hover:brightness-110 transition-all duration-300">
                                Cadastrar {tipoEspaco.toLowerCase()}
                            </button>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}
