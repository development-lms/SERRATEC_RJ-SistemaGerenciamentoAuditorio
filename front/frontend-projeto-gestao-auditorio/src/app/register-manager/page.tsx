'use client';

import React, { useState, useEffect, ChangeEvent, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import axios, { AxiosError } from 'axios';
import { Menu, LayoutGrid, User, Box, Settings, LogOut, X } from 'lucide-react';

// --- INTERFACES PARA TIPAGEM ---
interface Company {
    companyId: string;
    name: string;
    cnpj: string;
}

interface Feedback {
    type: 'success' | 'error';
    message: string;
}

// --- COMPONENTES AUXILIARES ---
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

const FeedbackMessage = ({ feedback }: { feedback: Feedback | null }) => {
    if (!feedback) return null;
    const isSuccess = feedback.type === 'success';
    const bgColor = isSuccess
        ? 'bg-green-100 dark:bg-green-900'
        : 'bg-red-100 dark:bg-red-900';
    const textColor = isSuccess
        ? 'text-green-800 dark:text-green-200'
        : 'text-red-800 dark:text-red-200';

    return (
        <div
            className={`${bgColor} ${textColor} p-4 rounded-lg mb-6 text-center`}
        >
            {feedback.message}
        </div>
    );
};

// --- COMPONENTE PRINCIPAL ---
export default function RegisterManagerPage() {
    const router = useRouter();

    // --- ESTADOS DA UI ---
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [showProfileModal, setShowProfileModal] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [feedback, setFeedback] = useState<Feedback | null>(null);

    // --- ESTADOS DE DADOS ---
    const [companies, setCompanies] = useState<Company[]>([]);
    const [managerFormData, setManagerFormData] = useState({
        username: '',
        email: '',
        password: '',
        cpf: '',
        phoneNumber: '',
        rgNumber: '',
        companyId: '',
    });

    // --- BUSCA DE DADOS INICIAL (EMPRESAS) ---
    useEffect(() => {
        const fetchCompanies = async () => {
            const token = localStorage.getItem('token');
            if (!token) {
                setFeedback({
                    type: 'error',
                    message:
                        'Token de autenticação não encontrado. Faça o login novamente.',
                });
                return;
            }
            try {
                const response = await axios.get(
                    'http://localhost:8080/admin/company',
                    {
                        headers: { Authorization: `Bearer ${token}` },
                    },
                );

                if (response.data && Array.isArray(response.data.content)) {
                    const validCompanies = response.data.content.filter(
                        (company: Company) => company && company.companyId,
                    );
                    setCompanies(validCompanies);
                }
            } catch (error) {
                console.error('Erro ao buscar empresas:', error);
                setFeedback({
                    type: 'error',
                    message: 'Não foi possível carregar a lista de empresas.',
                });
            }
        };
        fetchCompanies();
    }, []);

    // --- FUNÇÕES DE MANIPULAÇÃO DO FORMULÁRIO ---
    const handleManagerFormChange = (
        e: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
    ) => {
        const { name, value } = e.target;
        setManagerFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleManagerSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!managerFormData.companyId) {
            setFeedback({
                type: 'error',
                message: 'Por favor, selecione uma empresa.',
            });
            return;
        }
        setIsLoading(true);
        setFeedback(null);
        const token = localStorage.getItem('token');

        const payload = {
            ...managerFormData,
            cpf: managerFormData.cpf.replace(/[^\d]/g, ''),
            photoUrl: 'https://picsum.photos/200/300',
        };

        try {
            await axios.post('http://localhost:8080/admin/user', payload, {
                headers: { Authorization: `Bearer ${token}` },
            });
            setFeedback({
                type: 'success',
                message: 'Gestor cadastrado com sucesso!',
            });
            setManagerFormData({
                username: '',
                email: '',
                password: '',
                cpf: '',
                phoneNumber: '',
                rgNumber: '',
                companyId: '',
            });
        } catch (error) {
            const axiosError = error as AxiosError<{ message: string }>;
            const errorMessage =
                axiosError.response?.data?.message ||
                'Ocorreu um erro desconhecido.';
            setFeedback({
                type: 'error',
                message: `Falha ao cadastrar gestor: ${errorMessage}`,
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex flex-col min-h-screen bg-gray-100 dark:bg-gray-900 text-black dark:text-white transition-colors duration-300">
            <div className="flex flex-1 transition-all duration-300">
                {/* --- Sidebar --- */}
                <aside
                    className={`bg-verde-t2m dark:bg-gray-800 ${sidebarCollapsed ? 'w-16' : 'w-64'} p-6 flex flex-col items-center relative transition-all duration-300 ease-in-out`}
                >
                    <button
                        onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                        className="absolute top-4 right-4 hover:scale-110 transition"
                    >
                        <Menu size={28} />
                    </button>
                    {!sidebarCollapsed && (
                        <div className="text-center">
                            <img
                                src={'/img/logot2m(2).png'}
                                alt="T2M logo"
                                className="h-28 mx-auto"
                            />
                            <h2 className="text-xl font-bold mt-8 mb-2 text-white">
                                Olá, administrador!
                            </h2>
                            <p className="mb-4 text-white">Seja bem-vindo ao ambiente virtual da T2M!</p>
                            <p className='mb-4 text-white'>Saiba mais sobre nossas ferramentas e confira as novidades da página inicial.</p>
                        </div>
                    )}
                </aside>

                {/* --- Conteúdo Principal --- */}
                <main className="flex-1 bg-gray-200 dark:bg-gray-900 p-8 transition-all duration-300 overflow-y-auto">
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

                    {/* --- Formulário de Cadastro de Gestor --- */}
                    <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-md max-w-3xl mx-auto">
                        <h1 className="text-2xl font-bold mb-6 text-center text-black">
                            Cadastrar Gestor
                        </h1>

                        <FeedbackMessage feedback={feedback} />

                        <form
                            onSubmit={handleManagerSubmit}
                            className="flex flex-col gap-4"
                        >
                            <label className="font-medium">
                                Nome de usuário:
                                <input
                                    type="text"
                                    name="username"
                                    value={managerFormData.username}
                                    onChange={handleManagerFormChange}
                                    placeholder="Digite o nome de usuário"
                                    className="mt-1 w-full p-2 border border-gray-300 dark:border-gray-700 rounded-lg dark:bg-gray-900"
                                    required
                                />
                            </label>
                            <label className="font-medium">
                                CPF:
                                <input
                                    type="text"
                                    name="cpf"
                                    value={managerFormData.cpf}
                                    onChange={handleManagerFormChange}
                                    placeholder="Ex: 000.000.000-00"
                                    className="mt-1 w-full p-2 border border-gray-300 dark:border-gray-700 rounded-lg dark:bg-gray-900"
                                    required
                                />
                            </label>
                            <label className="font-medium">
                                RG:
                                <input
                                    type="text"
                                    name="rgNumber"
                                    value={managerFormData.rgNumber}
                                    onChange={handleManagerFormChange}
                                    placeholder="Ex: 12.345.678-9"
                                    className="mt-1 w-full p-2 border border-gray-300 dark:border-gray-700 rounded-lg dark:bg-gray-900"
                                    required
                                />
                            </label>
                            <label className="font-medium">
                                Telefone:
                                <input
                                    type="tel"
                                    name="phoneNumber"
                                    value={managerFormData.phoneNumber}
                                    onChange={handleManagerFormChange}
                                    placeholder="Ex: (11) 99999-9999"
                                    className="mt-1 w-full p-2 border border-gray-300 dark:border-gray-700 rounded-lg dark:bg-gray-900"
                                    required
                                />
                            </label>
                            <label className="font-medium">
                                E-mail corporativo:
                                <input
                                    type="email"
                                    name="email"
                                    value={managerFormData.email}
                                    onChange={handleManagerFormChange}
                                    placeholder="Ex: gestor@empresa.com"
                                    className="mt-1 w-full p-2 border border-gray-300 dark:border-gray-700 rounded-lg dark:bg-gray-900"
                                    required
                                />
                            </label>
                            <label className="font-medium">
                                Senha:
                                <input
                                    type="password"
                                    name="password"
                                    value={managerFormData.password}
                                    onChange={handleManagerFormChange}
                                    placeholder="Digite a senha"
                                    className="mt-1 w-full p-2 border border-gray-300 dark:border-gray-700 rounded-lg dark:bg-gray-900"
                                    required
                                />
                            </label>
                            <label className="font-medium">
                                Empresa de atuação:
                                <select
                                    name="companyId"
                                    value={managerFormData.companyId}
                                    onChange={handleManagerFormChange}
                                    className="mt-1 w-full p-2 border border-gray-300 dark:border-gray-700 rounded-lg dark:bg-gray-900"
                                    required
                                >
                                    <option value="" disabled>
                                        Selecione uma empresa
                                    </option>
                                    {companies.map((company) => (
                                        <option
                                            key={company.companyId}
                                            value={company.companyId}
                                        >
                                            {company.name}
                                        </option>
                                    ))}
                                </select>
                            </label>
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="mt-6 bg-verde-t2m text-white py-2 px-4 rounded-lg hover:brightness-110 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isLoading
                                    ? 'Cadastrando...'
                                    : 'Cadastrar Gestor'}
                            </button>
                        </form>
                    </div>
                </main>
            </div>

            {/* Modal de perfil */}
            {showProfileModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white dark:bg-gray-800 rounded-xl p-8 w-full max-w-lg">
                        <button
                            onClick={() => setShowProfileModal(false)}
                            className="absolute top-4 right-4"
                        >
                            <X />
                        </button>
                        <h2 className="text-2xl font-bold mb-6 text-center">
                            Informações Pessoais
                        </h2>
                        <p>A edição de perfil pode ser implementada aqui.</p>
                    </div>
                </div>
            )}
        </div>
    );
}
