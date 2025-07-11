'use client';

import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import {
    Menu,
    LayoutGrid,
    User,
    Settings,
    Box,
    LogOut,
    Pencil,
    X,
    Trash2,
    Check,
} from 'lucide-react';

interface CompanyQuota {
    companyId: string;
    name: string;
    email: string;
    cnpj: string;
    monthlyLimitHours: number;
    consumedHours: number;
    additionalHoursApproved: number;
}

interface CompanyUpdatePayload {
    companyId: string;
    name: string;
    cnpj: string;
    email: string;
}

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
        onClick={onClick}
        className="flex flex-col items-center gap-1 cursor-pointer group"
    >
        <div className="text-black dark:text-white group-hover:text-verde-t2m transition-colors">
            {icon}
        </div>
        <span className="text-sm font-medium text-black dark:text-white group-hover:text-verde-t2m transition-colors">
            {label}
        </span>
    </div>
);

const fieldLabels: { [key: string]: string } = {
    name: 'Nome',
    email: 'E-mail',
    cnpj: 'CNPJ',
    monthlyLimitHours: 'Limite Mensal de Horas',
    consumedHours: 'Horas Consumidas',
    additionalHoursApproved: 'Horas Adicionais Aprovadas',
};

export default function AdminDashboard() {
    const router = useRouter();
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [darkMode, setDarkMode] = useState(false);
    const [companyQuotas, setCompanyQuotas] = useState<CompanyQuota[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [selectedCompanyQuota, setSelectedCompanyQuota] = useState<CompanyQuota | null>(null);
    const [editableCompanyData, setEditableCompanyData] = useState<CompanyUpdatePayload | null>(null);
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        document.documentElement.classList.toggle('dark', darkMode);
    }, [darkMode]);

    const fetchCompanyQuotas = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);

            const authToken = localStorage.getItem('token');

            if (!authToken) {
                console.error("Token de autenticação não encontrado no localStorage.");
                localStorage.removeItem('token');
                router.push('/');
                setError('Token de autenticação não encontrado. Por favor, faça login.');
                setLoading(false);
                return;
            }

            const response = await fetch(`http://localhost:8080/admin/company-hours-quota/with-quota`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${authToken}`,
                },
            });

            if (!response.ok) {
                if (response.status === 401) {
                    console.error("Erro 401: Não autorizado. Redirecionando para login.");
                    localStorage.removeItem('token');
                    router.push('/');
                    throw new Error('Sessão expirada ou não autorizada. Por favor, faça login novamente.');
                }
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data: CompanyQuota[] = await response.json();
            setCompanyQuotas(data);


        } catch (err: any) {
            setError(err.message);
            setCompanyQuotas([]);

        } finally {
            setLoading(false);
        }
    }, [router]);

    useEffect(() => {
        fetchCompanyQuotas();
    }, [fetchCompanyQuotas]);

    const openModal = (company: CompanyQuota) => {
        setSelectedCompanyQuota({ ...company });
        setEditableCompanyData({
            companyId: company.companyId,
            name: company.name,
            cnpj: company.cnpj,
            email: company.email,
        });
        setIsEditing(false);
    };

    const closeModal = () => {
        setSelectedCompanyQuota(null);
        setEditableCompanyData(null);
        setIsEditing(false);
    };

    const toggleSidebar = () => setSidebarCollapsed((prev) => !prev);

    const updateEditableField = (field: keyof CompanyUpdatePayload, value: string) => {
        setEditableCompanyData((prev: CompanyUpdatePayload | null) => {
            if (!prev) return null;
            return {
                ...prev,
                [field]: value,
            };
        });
    };

    const deleteCompany = async (companyId: string) => {
        const router = useRouter();
        const authToken = localStorage.getItem('token');

        console.log('[deleteCompany] companyId:', companyId);
        console.log('[deleteCompany] token from localStorage:', authToken);

        if (!authToken) {
            console.warn('[deleteCompany] sem token de autenticação, redirecionando para login');
            alert('Você não está autenticado.');
            router.push('/');
            return;
        }

        const confirmDelete = window.confirm('Tem certeza que deseja excluir esta empresa?');
        console.log('[deleteCompany] confirmDelete:', confirmDelete);
        if (!confirmDelete) {
            console.log('[deleteCompany] usuário cancelou a exclusão');
            return;
        }

        try {
            console.log('[deleteCompany] enviando requisição DELETE para /admin/company/', companyId);
            const response = await axios.delete(
            `http://localhost:8080/admin/company/${companyId}`,
            {
                headers: {
                Authorization: `Bearer ${authToken}`,
            },
            validateStatus: () => true,
                }
            );

            console.log('[deleteCompany] resposta recebida:', {
            status: response.status,
            statusText: response.statusText,
            data: response.data,
            headers: response.headers,
            config: response.config,
            });

            if (response.status === 204) {
                console.info('[deleteCompany] 204 No Content — empresa excluída com sucesso');
                alert('Empresa excluída com sucesso!');
                fetchCompanyQuotas();
                closeModal();
                return;
            }

            if (response.status === 401) {
                console.warn('[deleteCompany] 401 não autorizado — token inválido/expirado');
                localStorage.removeItem('token');
                alert('Sessão expirada ou não autorizada. Faça login novamente.');
                router.push('/');
                return;
            }

            if (response.status >= 400) {
                console.error('[deleteCompany] erro HTTP:', response.status, response.data);
                throw new Error(`Erro ao excluir empresa: status ${response.status} – ${JSON.stringify(response.data)}`);
            }

            console.info('[deleteCompany] status OK, processando corpo da resposta');
            alert(response.data?.message || 'Empresa excluída com sucesso!');
            fetchCompanyQuotas();
            closeModal();

        } catch (err: any) {
            console.error('[deleteCompany] exception capturada no catch:', err);
            setError(err.message || 'Erro desconhecido');
            alert(`Falha ao excluir empresa: ${err.message}`);
        }
    };

    const saveChanges = async () => {
        if (!editableCompanyData) return;

        const authToken = localStorage.getItem('token');
        if (!authToken) {
            alert('Você não está autenticado.');
            router.push('/');
            return;
        }

        try {
            const response = await fetch(`http://localhost:8080/admin/company/${editableCompanyData.companyId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${authToken}`,
                },
                body: JSON.stringify(editableCompanyData),
            });

            if (!response.ok) {
                if (response.status === 401) {
                    localStorage.removeItem('token');
                    router.push('/');
                    alert('Sessão expirada ou não autorizada. Faça login novamente.');
                }
                throw new Error(`Erro ao salvar alterações: HTTP error! status: ${response.status}`);
            }

            alert('Alterações salvas com sucesso!');
            fetchCompanyQuotas();
            setIsEditing(false);
            setSelectedCompanyQuota(prev => prev ? { ...prev, ...editableCompanyData } : null);

        } catch (err: any) {
            console.error('Erro ao salvar alterações:', err);
            setError(err.message);
        }
    };

    return (
        <div className="flex flex-col min-h-screen bg-gray-100 dark:bg-gray-900 text-black dark:text-white transition-colors duration-300">
            <div className="flex flex-1 transition-all duration-300">
                {/* Sidebar */}
                <aside
                    className={`bg-verde-t2m dark:bg-gray-800 ${sidebarCollapsed ? 'w-16' : 'w-64'} p-6 flex flex-col items-center relative transition-all`}
                >
                    <button
                        onClick={toggleSidebar}
                        className="absolute top-4 right-4 hover:scale-110 transition"
                    >
                        <Menu size={28} />
                    </button>
                    {!sidebarCollapsed && (
                        <>
                            <img
                                src={
                                    darkMode
                                        ? '/img/logot2m(dark).png'
                                        : '/img/logot2m(2).png'
                                }
                                alt="Logo"
                                className="h-28 mb-6"
                            />
                            <h2 className="text-xl font-bold mb-2">
                                Olá, administrador!
                            </h2>
                            <p className="mb-4">
                                Seja bem-vindo ao ambiente virtual da T2M!
                            </p>
                            <p>
                                Saiba mais sobre nossas ferramentas na página
                                inicial.
                            </p>
                        </>
                    )}
                </aside>

                {/* Navbar */}
                <main className="flex-1 bg-gray-200 dark:bg-gray-900 p-8 transition-all">
                    <div className="flex justify-between items-center gap-5 mb-8">
                        <NavItem
                            icon={<LayoutGrid />}
                            label="Início"
                            onClick={() => router.push('/admin-dashboard')}
                        />
                        <NavItem icon={<User />} label="Perfil" />
                        <NavItem
                            icon={<Box />}
                            label="Nossos espaços"
                            onClick={() => router.push('/our-spaces')}
                        />
                        <NavItem icon={<Settings />} label="Sistema" />
                        <NavItem
                            icon={<LogOut />}
                            label="Sair"
                            onClick={() => {
                                localStorage.removeItem('token');
                                router.push('/');
                            }}
                        />
                    </div>

                    <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-md">
                        <h1 className="text-2xl font-bold mb-6 text-center">
                            Empresas e Cotas de Horas
                        </h1>

                        {loading ? (
                            <div className="text-center py-10">
                                Carregando empresas...
                            </div>
                        ) : error ? (
                            <div className="text-center py-10 text-red-500">
                                Erro ao carregar empresas: {error}
                            </div>
                        ) : companyQuotas.length === 0 ? (
                            <div className="text-center py-10 text-gray-500 dark:text-gray-400">
                                Nenhuma empresa encontrada.
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {companyQuotas.map((company) => (
                                    <div
                                        key={company.companyId}
                                        onClick={() => openModal(company)}
                                        className={`rounded-2xl p-6 shadow-md bg-indigo-600 text-white cursor-pointer hover:scale-105 transition`}
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="h-16 w-16 rounded-full bg-white flex items-center justify-center text-black font-bold text-lg">
                                                {company.name.charAt(0).toUpperCase()}
                                            </div>
                                            <div>
                                                <h2 className="text-xl font-bold">
                                                    {company.name}
                                                </h2>
                                                <p className="text-sm">
                                                    CNPJ: {company.cnpj}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="mt-4 space-y-1">
                                            <p>
                                                <span className="font-semibold">
                                                    {fieldLabels.monthlyLimitHours}:
                                                </span>{' '}
                                                {company.monthlyLimitHours} horas
                                            </p>
                                            <p>
                                                <span className="font-semibold">
                                                    {fieldLabels.consumedHours}:
                                                </span>{' '}
                                                {company.consumedHours} horas
                                            </p>
                                            <p>
                                                <span className="font-semibold">
                                                    {fieldLabels.additionalHoursApproved}:
                                                </span>{' '}
                                                {company.additionalHoursApproved} horas
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </main>
            </div>

            {/* Modal da Empresa e Cota de Horas */}
            {selectedCompanyQuota && editableCompanyData && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 w-full max-w-2xl relative overflow-y-auto max-h-[90vh]">
                        <button
                            className="absolute top-4 right-4"
                            onClick={closeModal}
                        >
                            <X />
                        </button>

                        <div className="flex flex-col items-center mb-4">
                            <div className="w-28 h-28 rounded-full bg-gray-300 dark:bg-gray-700 flex items-center justify-center text-5xl font-bold text-black dark:text-white">
                                {selectedCompanyQuota.name.charAt(0).toUpperCase()}
                            </div>
                        </div>

                        <h2 className="text-2xl font-bold mb-4 text-center">
                            {selectedCompanyQuota.name}
                        </h2>

                        <div className="space-y-3">
                            {/* Campos Editáveis */}
                            {['name', 'email', 'cnpj'].map((key) => {
                                const fieldKey = key as keyof CompanyUpdatePayload;
                                return (
                                    <div key={fieldKey}>
                                        <label className="block font-semibold mb-1 capitalize">
                                            {fieldLabels[fieldKey]}:
                                        </label>
                                        <input
                                            type="text"
                                            value={editableCompanyData[fieldKey]}
                                            onChange={(e) => updateEditableField(fieldKey, e.target.value)}
                                            readOnly={!isEditing}
                                            className="w-full p-2 rounded-lg bg-gray-100 dark:bg-gray-700"
                                        />
                                    </div>
                                );
                            })}

                            {['monthlyLimitHours', 'consumedHours', 'additionalHoursApproved'].map((key) => {
                                const fieldKey = key as keyof CompanyQuota;
                                return (
                                    <div key={fieldKey}>
                                        <label className="block font-semibold mb-1 capitalize">
                                            {fieldLabels[fieldKey]}:
                                        </label>
                                        <input
                                            type="text"
                                            value={selectedCompanyQuota[fieldKey]}
                                            readOnly
                                            className="w-full p-2 rounded-lg bg-gray-100 dark:bg-gray-700 cursor-not-allowed"
                                        />
                                    </div>
                                );
                            })}
                        </div>

                        <div className="flex justify-between mt-6">
                            <button
                                onClick={() => deleteCompany(selectedCompanyQuota.companyId)}
                                className="bg-red-600 text-white py-2 px-4 rounded-lg hover:brightness-110"
                            >
                                Excluir Empresa
                            </button>

                            {isEditing ? (
                                <button
                                    onClick={saveChanges}
                                    className="bg-verde-t2m text-white py-2 px-4 rounded-lg hover:brightness-110"
                                >
                                    Salvar Alterações
                                </button>
                            ) : (
                                <button
                                    onClick={() => setIsEditing(true)}
                                    className="bg-verde-t2m text-white py-2 px-4 rounded-lg hover:brightness-110"
                                >
                                    <Pencil size={16} /> Editar
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}