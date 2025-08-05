'use client';

import React, { useState, useEffect, useCallback } from 'react';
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
    ChevronLeft,
    ChevronRight
} from 'lucide-react';
import axios from 'axios';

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

interface CompanyResponse {
    content: CompanyQuota[];
    number: number;
    totalPages: number;
    totalElements: number;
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

export default function RegisteredCompaniesPage() {
    const router = useRouter();

    // --- Estados do Componente ---
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [darkMode, setDarkMode] = useState(false);
    
    const [companyQuotas, setCompanyQuotas] = useState<CompanyQuota[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [currentPage, setCurrentPage] = useState(0);
    const [totalServerPages, setTotalServerPages] = useState(1);

    const [selectedCompanyQuota, setSelectedCompanyQuota] = useState<CompanyQuota | null>(null);
    const [editableCompanyData, setEditableCompanyData] = useState<CompanyUpdatePayload | null>(null);
    const [isEditing, setIsEditing] = useState(false);

    // --- Funções de API ---

    const fetchCompanyQuotas = useCallback(async (page = 0, size = 10) => {
        setLoading(true);
        setError(null);
        try {
            const authToken = localStorage.getItem('token');
            if (!authToken) {
                throw new Error('Token de autenticação não encontrado. Por favor, faça login.');
            }

            const response = await axios.get<CompanyResponse>(
                `http://localhost:8080/admin/company?page=${page}&size=${size}`, {
                    headers: {
                        Authorization: `Bearer ${authToken}`,
                    },
                }
            );

            setCompanyQuotas(response.data.content);
            setCurrentPage(response.data.number);
            setTotalServerPages(response.data.totalPages);

        } catch (err: any) {
            if (axios.isAxiosError(err) && err.response?.status === 401) {
                setError('Sessão expirada ou não autorizada. Por favor, faça login novamente.');
                localStorage.removeItem('token');
                router.push('/');
            } else {
                setError(err.message || 'Ocorreu um erro ao buscar as empresas.');
            }
            setCompanyQuotas([]);
        } finally {
            setLoading(false);
        }
    }, [router]);

    useEffect(() => {
        fetchCompanyQuotas(currentPage);
    }, [fetchCompanyQuotas, currentPage]);

    useEffect(() => {
        document.documentElement.classList.toggle('dark', darkMode);
    }, [darkMode]);

    const deleteCompany = useCallback(async (companyId: string) => {
        if (!window.confirm('Tem certeza que deseja excluir esta empresa? A ação não pode ser desfeita.')) {
            return;
        }

        try {
            const authToken = localStorage.getItem('token');
            if (!authToken) {
                alert('Sessão expirada. Faça login novamente.');
                router.push('/');
                return;
            }

            await axios.delete(`http://localhost:8080/admin/company/${companyId}`, {
                headers: {
                    'Authorization': `Bearer ${authToken}`,
                },
            });

            alert('Empresa excluída com sucesso!');
            closeModal();
            fetchCompanyQuotas(currentPage);

        } catch (err: any) {
            console.error('[deleteCompany] Erro:', err);
            const errorMessage = err.response?.data?.message || err.message || 'Erro desconhecido ao excluir empresa.';
            alert(`Falha ao excluir empresa: ${errorMessage}`);
        }
    }, [router, fetchCompanyQuotas, currentPage]);

    const saveChanges = useCallback(async () => {
        if (!editableCompanyData) return;

        try {
            const authToken = localStorage.getItem('token');
            if (!authToken) {
                alert('Sessão expirada. Faça login novamente.');
                router.push('/');
                return;
            }
            
            await axios.put(
                `http://localhost:8080/admin/company/${editableCompanyData.companyId}`,
                editableCompanyData, {
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${authToken}`,
                    },
                }
            );

            alert('Alterações salvas com sucesso!');
            setIsEditing(false);
            fetchCompanyQuotas(currentPage);
            closeModal();

        } catch (err: any) {
            console.error('[saveChanges] Erro:', err);
            const errorMessage = err.response?.data?.message || err.message || 'Erro desconhecido ao salvar alterações.';
            alert(`Falha ao salvar alterações: ${errorMessage}`);
        }
    }, [editableCompanyData, router, fetchCompanyQuotas, currentPage]);


    // --- Funções de Controle de UI ---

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

    const updateEditableField = (field: keyof CompanyUpdatePayload, value: string) => {
        setEditableCompanyData(prev => prev ? { ...prev, [field]: value } : null);
    };

    const paginate = (page: number) => {
        if (page >= 0 && page < totalServerPages) {
            setCurrentPage(page);
        }
    };

    return (
        <div className="flex flex-col min-h-screen bg-gray-100 dark:bg-gray-900 text-black dark:text-white transition-colors duration-300">
            <div className="flex flex-1 transition-all duration-300">
                {/* Sidebar */}
                <aside className={`bg-verde-t2m dark:bg-gray-800 ${sidebarCollapsed ? 'w-16' : 'w-64'} p-6 flex flex-col items-center relative transition-all`}>
                    <button onClick={() => setSidebarCollapsed(!sidebarCollapsed)} className="absolute top-4 right-4 hover:scale-110 transition">
                        <Menu size={28} />
                    </button>
                    {!sidebarCollapsed && (
                        <>
                            <img src={darkMode ? '/img/logot2m(dark).png' : '/img/logot2m(2).png'} alt="Logo" className="h-28 mb-6" />
                            <h2 className="text-xl font-bold mb-2 text-center">Olá, administrador!</h2>
                            <p className="text-center">Seja bem-vindo ao ambiente virtual da T2M!</p>
                        </>
                    )}
                </aside>

                {/* Navbar e Conteúdo Principal */}
                <main className="flex-1 bg-gray-200 dark:bg-gray-900 p-8 transition-all">
                    <div className="flex justify-between items-center gap-5 mb-8">
                        <NavItem icon={<LayoutGrid />} label="Início" onClick={() => router.push('/admin-dashboard')} />
                        <NavItem icon={<User />} label="Perfil" />
                        <NavItem icon={<Box />} label="Nossos espaços" onClick={() => router.push('/our-spaces')} />
                        <NavItem icon={<Settings />} label="Sistema" />
                        <NavItem icon={<LogOut />} label="Sair" onClick={() => {
                            localStorage.removeItem('token');
                            router.push('/');
                        }} />
                    </div>

                    <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-md">
                        <h1 className="text-2xl font-bold mb-6 text-center">Empresas e Cotas de Horas</h1>

                        {loading ? (
                            <div className="text-center py-10">Carregando empresas...</div>
                        ) : error ? (
                            <div className="text-center py-10 text-red-500">Erro: {error}</div>
                        ) : companyQuotas.length === 0 ? (
                            <div className="text-center py-10 text-gray-500 dark:text-gray-400">Nenhuma empresa encontrada.</div>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {companyQuotas.map((company) => (
                                    <div
                                        key={company.companyId}
                                        onClick={() => openModal(company)}
                                        className="rounded-2xl p-6 shadow-md bg-indigo-600 text-white cursor-pointer hover:scale-105 transition"
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="h-16 w-16 rounded-full bg-white flex items-center justify-center text-black font-bold text-lg">
                                                {company.name.charAt(0)}
                                            </div>
                                            <div>
                                                <h2 className="text-xl font-bold">{company.name}</h2>
                                                <p className="text-sm">{company.cnpj}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Controles de Paginação */}
                        {totalServerPages > 1 && (
                            <div className="flex justify-center mt-8 gap-4">
                                <button onClick={() => paginate(currentPage - 1)} disabled={currentPage === 0 || loading} className="p-2 rounded-full bg-verde-t2m text-white disabled:opacity-50">
                                    <ChevronLeft size={20} />
                                </button>
                                <span className="self-center">Página {currentPage + 1} de {totalServerPages}</span>
                                <button onClick={() => paginate(currentPage + 1)} disabled={currentPage === totalServerPages - 1 || loading} className="p-2 rounded-full bg-verde-t2m text-white disabled:opacity-50">
                                    <ChevronRight size={20} />
                                </button>
                            </div>
                        )}
                    </div>
                </main>
            </div>

            {/* Modal */}
            {selectedCompanyQuota && editableCompanyData && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 w-full max-w-2xl relative overflow-y-auto max-h-[90vh]">
                        <button className="absolute top-4 right-4" onClick={closeModal}><X /></button>
                        
                        <div className="flex flex-col items-center mb-4">
                            <div className="w-28 h-28 rounded-full bg-gray-300 dark:bg-gray-700 flex items-center justify-center text-5xl font-bold text-black dark:text-white">
                                {selectedCompanyQuota.name.charAt(0).toUpperCase()}
                            </div>
                        </div>

                        <h2 className="text-2xl font-bold mb-4 text-center">{editableCompanyData.name}</h2>

                        <div className="space-y-3">
                            <div>
                                <label className="block font-semibold mb-1">Nome:</label>
                                <input type="text" value={editableCompanyData.name} onChange={(e) => updateEditableField('name', e.target.value)} readOnly={!isEditing} className="w-full p-2 rounded-lg bg-gray-100 dark:bg-gray-700 read-only:bg-gray-200 dark:read-only:bg-gray-600" />
                            </div>
                            <div>
                                <label className="block font-semibold mb-1">CNPJ:</label>
                                <input type="text" value={editableCompanyData.cnpj} onChange={(e) => updateEditableField('cnpj', e.target.value)} readOnly={!isEditing} className="w-full p-2 rounded-lg bg-gray-100 dark:bg-gray-700 read-only:bg-gray-200 dark:read-only:bg-gray-600" />
                            </div>
                            <div>
                                <label className="block font-semibold mb-1">E-mail:</label>
                                <input type="email" value={editableCompanyData.email} onChange={(e) => updateEditableField('email', e.target.value)} readOnly={!isEditing} className="w-full p-2 rounded-lg bg-gray-100 dark:bg-gray-700 read-only:bg-gray-200 dark:read-only:bg-gray-600" />
                            </div>
                        </div>

                        <div className="flex justify-between mt-6">
                            <button onClick={() => deleteCompany(selectedCompanyQuota.companyId)} className="bg-red-600 text-white py-2 px-4 rounded-lg hover:brightness-110 flex items-center gap-2">
                                <Trash2 size={16} /> Excluir
                            </button>

                            {isEditing ? (
                                <button onClick={saveChanges} className="bg-green-600 text-white py-2 px-4 rounded-lg hover:brightness-110 flex items-center gap-2">
                                    <Check size={16} /> Salvar
                                </button>
                            ) : (
                                <button onClick={() => setIsEditing(true)} className="bg-verde-t2m text-white py-2 px-4 rounded-lg hover:brightness-110 flex items-center gap-2">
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