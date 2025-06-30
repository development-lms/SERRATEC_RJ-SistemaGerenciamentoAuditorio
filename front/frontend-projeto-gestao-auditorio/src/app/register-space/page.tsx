'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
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
    Check,
    Upload,
    X,
} from 'lucide-react';

const NavItem = ({
    icon,
    label,
    onClick,
}: {
    icon: React.ReactNode;
    label: string;
    onClick?: () => void;
}) => (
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

export default function AdminDashboard() {
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [darkMode, setDarkMode] = useState(false);
    const [tipoEspaco, setTipoEspaco] = useState('Sala de reunião');
    const [showProfileModal, setShowProfileModal] = useState(false);
    const [isEditing, setIsEditing] = useState(false);

    const [profileData, setProfileData] = useState({
        nome: 'João Silva',
        identidade: '123456789',
        cpf: '000.000.000-00',
        endereco: 'Rua das Flores, 123 - São Paulo - SP',
        email: 'joao.silva@empresa.com',
        foto: '',
    });

    const router = useRouter();

    useEffect(() => {
        document.documentElement.classList.toggle('dark', darkMode);
    }, [darkMode]);

    const toggleSidebar = () => setSidebarCollapsed((prev) => !prev);
    const toggleDarkMode = () => setDarkMode((prev) => !prev);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setProfileData((prev) => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const imageUrl = URL.createObjectURL(file);
            setProfileData((prev) => ({ ...prev, foto: imageUrl }));
        }
    };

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
                            icon={<LayoutGrid size={24} />}
                            label="início"
                            onClick={() => router.push('/admin-dashboard')}
                        />
                        <NavItem
                            icon={<User size={24} />}
                            label="Perfil"
                            onClick={() => setShowProfileModal(true)}
                        />
                        <NavItem
                            icon={<Box size={24} />}
                            label="Nossos espaços"
                            onClick={() => router.push('/our-spaces')}
                        />
                        <NavItem
                            icon={<Settings size={24} />}
                            label="Configurações"
                        />
                        <NavItem
                            icon={<LogOut size={24} />}
                            label="Sair"
                            onClick={() => router.push('/')}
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

            {/* Modal de Informações Pessoais */}
            {showProfileModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto relative">
                        <button
                            className="absolute top-4 right-4 text-gray-500 hover:text-red-500"
                            onClick={() => {
                                setShowProfileModal(false);
                                setIsEditing(false);
                            }}
                        >
                            <X />
                        </button>
                        <h2 className="text-2xl font-bold mb-6 text-center">
                            Informações Pessoais
                        </h2>

                        <div className="flex flex-col items-center mb-4">
                            <div className="w-24 h-24 rounded-full overflow-hidden bg-gray-300">
                                {profileData.foto ? (
                                    <img
                                        src={profileData.foto}
                                        alt="Foto de perfil"
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <div className="flex items-center justify-center h-full text-gray-500">
                                        Sem foto
                                    </div>
                                )}
                            </div>
                            {isEditing && (
                                <label className="mt-2 cursor-pointer text-sm text-verde-t2m hover:underline flex items-center gap-1">
                                    <Upload size={16} />
                                    <span>Selecionar foto</span>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleFileChange}
                                        className="hidden"
                                    />
                                </label>
                            )}
                        </div>

                        <div className="space-y-3">
                            {[
                                'nome',
                                'identidade',
                                'cpf',
                                'endereco',
                                'email',
                            ].map((field) => (
                                <div key={field}>
                                    <label className="block text-sm font-medium capitalize">
                                        {field}:
                                    </label>
                                    <input
                                        type="text"
                                        name={field}
                                        value={(profileData as any)[field]}
                                        onChange={handleInputChange}
                                        readOnly={!isEditing}
                                        className={`mt-1 w-full rounded-md border px-3 py-2 text-sm ${
                                            isEditing
                                                ? 'bg-white dark:bg-gray-700 border-gray-300'
                                                : 'bg-gray-100 dark:bg-gray-700 border-transparent'
                                        }`}
                                    />
                                </div>
                            ))}
                        </div>

                        <div className="flex justify-end gap-3 mt-6">
                            {!isEditing ? (
                                <button
                                    onClick={() => setIsEditing(true)}
                                    className="flex items-center gap-2 bg-verde-t2m text-white px-4 py-2 rounded-md hover:bg-green-700 transition"
                                >
                                    <Pencil size={16} /> Editar
                                </button>
                            ) : (
                                <button
                                    onClick={() => setIsEditing(false)}
                                    className="flex items-center gap-2 bg-verde-t2m text-white px-4 py-2 rounded-md hover:bg-green-700 transition"
                                >
                                    <Check size={16} /> Confirmar
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
