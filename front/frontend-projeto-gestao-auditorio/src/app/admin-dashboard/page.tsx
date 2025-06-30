'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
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
    Upload,
    Pencil,
    Check,
    X,
    MicVocal,
    PackagePlus,
} from 'lucide-react';
import { withAuth } from '@/components/withAuth';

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

const Card = ({
    icon,
    label,
    onClick,
}: {
    icon: React.ReactNode;
    label: string;
    onClick?: () => void;
}) => (
    <div
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-lg p-6 flex flex-col items-center justify-center cursor-pointer group transition"
        onClick={onClick}
    >
        <div className="text-5xl text-black dark:text-white group-hover:text-verde-t2m transition-colors mb-4">
            {icon}
        </div>
        <div className="text-xl text-black dark:text-white group-hover:text-verde-t2m transition-colors">
            {label}
        </div>
    </div>
);

function AdminDashboard() {
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [darkMode, setDarkMode] = useState(false);
    const [showProfileModal, setShowProfileModal] = useState(false);
    const [isEditing, setIsEditing] = useState(false);

    const router = useRouter();

    const [profileData, setProfileData] = useState({
        nome: 'João Silva',
        identidade: '123456789',
        cpf: '000.000.000-00',
        endereco: 'Rua das Flores, 123 - São Paulo - SP',
        email: 'joao.silva@empresa.com',
        foto: '',
    });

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

                    <div className="flex items-center mb-8">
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

                {/* Conteúdo principal */}
                <main className="flex-1 bg-gray-200 dark:bg-gray-900 p-8">
                    {/* Navbar */}
                    <div className="flex justify-between items-center gap-5 mb-8">
                        <NavItem
                            icon={<LayoutGrid size={24} />}
                            label="Início"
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

                    {/* Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                        <Card
                            icon={<Building2 className="w-10 h-10" />}
                            label="Empresas cadastradas"
                            onClick={() => router.push('/registered-companies')}
                        />
                        <Card
                            icon={<FolderPlus className="w-10 h-10" />}
                            label="Cadastrar empresas"
                            onClick={() => router.push('/register-company')}
                        />
                        <Card
                            icon={<UserPlus className="w-10 h-10" />}
                            label="Cadastrar gestor"
                            onClick={() => router.push('/register-manager')}
                        />
                        <Card
                            icon={<MapPlus className="w-10 h-10" />}
                            label="Cadastrar espaços"
                            onClick={() => router.push('/register-space')}
                        />
                        <Card
                            icon={<LayoutPanelLeft className="w-10 h-10" />}
                            label="Espaços cadastrados"
                            onClick={() => router.push('/registered-spaces')}
                        />
                        <Card
                            icon={<PackagePlus className="w-10 h-10" />}
                            label="Cadastrar equipamentos"
                            onClick={() => router.push('/register-equipment')}
                        />
                        <Card
                            icon={<MicVocal className="w-10 h-10" />}
                            label="Equipamentos cadastrados"
                            onClick={() => router.push('/registered-equipment')}
                        />
                    </div>
                </main>
            </div>

            {/* Modal de Informações Pessoais */}
            {showProfileModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white dark:bg-gray-800 rounded-xl p-8 w-full max-w-lg max-h-[90vh] overflow-y-auto relative">
                        <button
                            onClick={() => {
                                setShowProfileModal(false);
                                setIsEditing(false);
                            }}
                            className="absolute top-4 right-4 text-gray-500 hover:text-red-500 transition"
                        >
                            <X size={24} />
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
                                'email',
                                'endereco',
                            ].map((field) => (
                                <div key={field}>
                                    <label className="block text-sm font-medium capitalize">
                                        {field === 'nome'
                                            ? 'Nome completo:'
                                            : field === 'endereco'
                                              ? 'Residência:'
                                              : field.charAt(0).toUpperCase() +
                                                field.slice(1) +
                                                ':'}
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

export default withAuth(AdminDashboard, ['ROLE_ADMIN']);
