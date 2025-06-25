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

// Lista de empresas fictícias
const empresas = [
    {
        id: 1,
        nome: 'Test To Market LTDA',
        cnpj: 'XX.XXX.XXX/XXXX-XX',
        telefone: '(XX) XXXXX-XXXX',
        logo: '/img/logoT2M.png',
        horasUtilizadas: 8,
        cor: 'bg-green-500',
    },
    {
        id: 2,
        nome: 'Serratec',
        cnpj: 'XX.XXX.XXX/XXXX-XX',
        telefone: '(XX) XXXXX-XXXX',
        logo: '/img/logoserratec.png',
        horasUtilizadas: 4,
        cor: 'bg-blue-500',
    },
    {
        id: 3,
        nome: 'Brisa',
        cnpj: 'XX.XXX.XXX/XXXX-XX',
        telefone: '(XX) XXXXX-XXXX',
        logo: '/img/logobrisa.png',
        horasUtilizadas: 11,
        cor: 'bg-blue-800',
    },
    {
        id: 4,
        nome: 'Orange Business',
        cnpj: 'XX.XXX.XXX/XXXX-XX',
        telefone: '(XX) XXXXX-XXXX',
        logo: '/img/logoorange.png',
        horasUtilizadas: 6,
        cor: 'bg-orange-500',
    },
];

export default function AdminDashboard() {
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [darkMode, setDarkMode] = useState(false);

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

                    <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-md">
                        <h1 className="text-2xl font-bold mb-6 text-center">
                            Empresas Cadastradas
                        </h1>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {empresas.map((empresa) => (
                                <div
                                    key={empresa.id}
                                    className={`rounded-2xl p-6 shadow-md ${empresa.cor} text-white flex flex-col gap-4`}
                                >
                                    <div className="flex items-center gap-4">
                                        <img
                                            src={empresa.logo}
                                            alt={`Logo ${empresa.nome}`}
                                            className="h-16 w-16 rounded-full bg-white p-1"
                                        />
                                        <div>
                                            <h2 className="text-xl font-bold">
                                                {empresa.nome}
                                            </h2>
                                            <p className="text-sm">
                                                {empresa.cnpj}
                                            </p>
                                        </div>
                                    </div>

                                    <div>
                                        <p>
                                            <span className="font-semibold">
                                                Telefone:
                                            </span>{' '}
                                            {empresa.telefone}
                                        </p>
                                        <p>
                                            <span className="font-semibold">
                                                Limite mensal:
                                            </span>{' '}
                                            12 horas
                                        </p>
                                        <p>
                                            <span className="font-semibold">
                                                Horas utilizadas:
                                            </span>{' '}
                                            <span className="bg-white text-black px-2 py-1 rounded-lg">
                                                {empresa.horasUtilizadas} horas
                                            </span>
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
