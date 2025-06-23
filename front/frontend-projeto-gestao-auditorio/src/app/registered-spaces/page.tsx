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
    Pencil,
    X,
} from 'lucide-react';

const NavItem = ({ icon, label, onClick }: { icon: React.ReactNode; label: string; onClick?: () => void }) => (
    <div
        className="flex flex-col items-center gap-1 cursor-pointer group"
        onClick={onClick}
    >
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
    { id: 1, nome: 'Coworking A', tipo: 'Coworking', capacidade: 15, localizacao: 'Andar X - Sala Y', cor: 'bg-green-500' },
    { id: 2, nome: 'Auditório Master', tipo: 'Auditório', capacidade: 100, localizacao: 'Térreo - Sala Y', cor: 'bg-blue-500' },
    { id: 3, nome: 'Sala Reunião Omega', tipo: 'Sala de Reunião', capacidade: 8, localizacao: 'Andar X - Sala Y', cor: 'bg-purple-600' },
    { id: 4, nome: 'Coworking Beta', tipo: 'Coworking', capacidade: 10, localizacao: 'Andar X - Sala Y', cor: 'bg-orange-500' },
    { id: 5, nome: 'Auditório Plus', tipo: 'Auditório', capacidade: 150, localizacao: 'Subsolo - Sala B', cor: 'bg-blue-800' },
    { id: 6, nome: 'Sala Reunião Delta', tipo: 'Sala de Reunião', capacidade: 6, localizacao: 'Andar 2 - Sala 202', cor: 'bg-pink-600' },
];

export default function AdminDashboard() {
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [darkMode, setDarkMode] = useState(false);
    const [filtro, setFiltro] = useState('Coworking');
    const [showModal, setShowModal] = useState(false);
    const [fotoPerfil, setFotoPerfil] = useState<string | null>(null);

    useEffect(() => {
        document.documentElement.classList.toggle('dark', darkMode);
    }, [darkMode]);

    const toggleSidebar = () => setSidebarCollapsed(prev => !prev);
    const toggleDarkMode = () => setDarkMode(prev => !prev);
    const espacosFiltrados = espacos.filter(espaco => espaco.tipo === filtro);

    const handleFotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => setFotoPerfil(reader.result as string);
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="flex flex-col min-h-screen bg-gray-100 dark:bg-gray-900 text-black dark:text-white transition-colors duration-300">
            <div className="flex flex-1 transition-all duration-300">
                <aside className={`bg-verde-t2m dark:bg-gray-800 ${sidebarCollapsed ? 'w-16' : 'w-64'} p-6 flex flex-col items-center relative transition-all duration-300 ease-in-out`}>
                    <button onClick={toggleSidebar} className="absolute top-4 right-4 hover:scale-110 transition">
                        <Menu size={28} />
                    </button>
                    <div className="flex items-center mb-8">
                        {!sidebarCollapsed && (
                            <img src={darkMode ? '/img/logot2m(dark).png' : '/img/logot2m(2).png'} alt="T2M logo" className="h-28 mr-2" />
                        )}
                    </div>
                    {!sidebarCollapsed && (
                        <>
                            <h2 className="text-xl font-bold mb-2">Olá, administrador!</h2>
                            <p className="mb-4">Seja bem-vindo ao ambiente virtual da T2M!</p>
                            <p>Selecione um espaço para visualizar os cadastrados.</p>
                        </>
                    )}
                    <div className="absolute bottom-4">
                        <button onClick={toggleDarkMode} className="p-2 rounded-full hover:bg-black/20 dark:hover:bg-white/20 transition">
                            <Moon size={24} />
                        </button>
                    </div>
                </aside>

                <main className="flex-1 bg-gray-200 dark:bg-gray-900 p-8 transition-all duration-300">
                    <div className="flex justify-between items-center gap-5 mb-8">
                        <NavItem icon={<LayoutGrid size={24} strokeWidth={1.5} />} label="Entrar" />
                        <NavItem icon={<User size={24} strokeWidth={1.5} />} label="Perfil" onClick={() => setShowModal(true)} />
                        <NavItem icon={<Settings size={24} strokeWidth={1.5} />} label="Sistema" />
                        <NavItem icon={<Building size={24} strokeWidth={1.5} />} label="Auditórios" />
                        <NavItem icon={<ScreenShare size={24} strokeWidth={1.5} />} label="Salas de reunião" />
                        <NavItem icon={<Box size={24} strokeWidth={1.5} />} label="Coworking" />
                        <NavItem icon={<LogOut size={24} strokeWidth={1.5} />} label="Sair" />
                    </div>

                    <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-md">
                        <h1 className="text-2xl font-bold mb-6 text-center">Espaços Cadastrados - {filtro}</h1>

                        <div className="flex justify-center gap-4 mb-6">
                            {['Coworking', 'Auditório', 'Sala de Reunião'].map(tipo => (
                                <button
                                    key={tipo}
                                    onClick={() => setFiltro(tipo)}
                                    className={`px-4 py-2 rounded-full border ${
                                        filtro === tipo ? 'bg-verde-t2m text-white' : 'bg-white dark:bg-black text-black dark:text-white'
                                    } hover:scale-105 transition`}
                                >
                                    {tipo}
                                </button>
                            ))}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {espacosFiltrados.map(espaco => (
                                <div key={espaco.id} className={`rounded-2xl p-6 shadow-md ${darkMode ? 'bg-black' : espaco.cor} text-white flex flex-col gap-4`}>
                                    <div className="flex items-center gap-4">
                                        <div className="h-16 w-16 rounded-full bg-white flex items-center justify-center text-black font-bold text-lg">
                                            {espaco.tipo.charAt(0)}
                                        </div>
                                        <div>
                                            <h2 className="text-xl font-bold">{espaco.nome}</h2>
                                            <p className="text-sm">{espaco.localizacao}</p>
                                        </div>
                                    </div>
                                    <div>
                                        <p><span className="font-semibold">Capacidade:</span> {espaco.capacidade} pessoas</p>
                                        <p><span className="font-semibold">Tipo:</span> {espaco.tipo}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </main>
            </div>

            {showModal && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl w-full max-w-md max-h-[90vh] overflow-y-auto relative">
                        <button
                            onClick={() => setShowModal(false)}
                            className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 dark:hover:text-white"
                        >
                            <X />
                        </button>
                        <h2 className="text-2xl font-bold text-center mb-4">Informações Pessoais</h2>

                        <div className="flex justify-center mb-4 relative">
                            <div className="w-28 h-28 rounded-full bg-gray-300 dark:bg-gray-700 flex items-center justify-center text-gray-600 dark:text-gray-300">
                                {fotoPerfil ? (
                                    <img src={fotoPerfil} alt="Foto de perfil" className="w-28 h-28 rounded-full object-cover" />
                                ) : (
                                    'Sem foto'
                                )}
                            </div>
                            <label className="absolute bottom-0 right-[30%] bg-verde-t2m p-2 rounded-full cursor-pointer hover:brightness-110">
                                <Pencil size={16} className="text-white" />
                                <input type="file" accept="image/*" className="hidden" onChange={handleFotoChange} />
                            </label>
                        </div>

                        <div className="flex flex-col gap-3">
                            <label className="text-sm">
                                Nome:
                                <input
                                    type="text"
                                    value="João Silva"
                                    readOnly
                                    className="w-full mt-1 p-2 rounded-lg bg-gray-100 dark:bg-gray-900"
                                />
                            </label>
                            <label className="text-sm">
                                Identidade:
                                <input
                                    type="text"
                                    value="123456789"
                                    readOnly
                                    className="w-full mt-1 p-2 rounded-lg bg-gray-100 dark:bg-gray-900"
                                />
                            </label>
                            <label className="text-sm">
                                CPF:
                                <input
                                    type="text"
                                    value="000.000.000-00"
                                    readOnly
                                    className="w-full mt-1 p-2 rounded-lg bg-gray-100 dark:bg-gray-900"
                                />
                            </label>
                            <label className="text-sm">
                                Endereço:
                                <input
                                    type="text"
                                    value="Rua das Flores, 123 - São Paulo - SP"
                                    readOnly
                                    className="w-full mt-1 p-2 rounded-lg bg-gray-100 dark:bg-gray-900"
                                />
                            </label>
                            <label className="text-sm">
                                Email:
                                <input
                                    type="email"
                                    value="joao.silva@empresa.com"
                                    readOnly
                                    className="w-full mt-1 p-2 rounded-lg bg-gray-100 dark:bg-gray-900"
                                />
                            </label>
                        </div>

                        <div className="flex justify-end mt-4">
                            <button className="flex items-center gap-2 bg-verde-t2m text-white px-4 py-2 rounded-lg hover:brightness-110">
                                <Pencil size={16} />
                                Editar
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
