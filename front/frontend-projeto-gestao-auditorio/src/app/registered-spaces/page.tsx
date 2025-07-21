'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import {
    Menu,
    LayoutGrid,
    User,
    Settings,
    Building,
    Box,
    LogOut,
    X,
    Pencil,
    Trash2,
    Check,
    Plus,
    ChevronLeft,
    ChevronRight,
} from 'lucide-react';
import axios from 'axios';

interface Venue {
    venueId: string;
    name: string;
    capacity: string;
    size: string;
    image: string;
    parking: boolean;
    minimumHoursToCancel: number;
}

interface Pageable {
    pageNumber: number;
    pageSize: number;
    sort: {
        empty: boolean;
        sorted: boolean;
        unsorted: boolean;
    };
    offset: number;
    paged: boolean;
    unpaged: boolean;
}

interface VenueResponse {
    content: Venue[];
    pageable: Pageable;
    last: boolean;
    totalElements: number;
    totalPages: number;
    size: number;
    number: number;
    sort: {
        empty: boolean;
        sorted: boolean;
        unsorted: boolean;
    };
    first: boolean;
    numberOfElements: number;
    empty: boolean;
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

const venueFieldLabels: { [key: string]: string } = {
    venueId: 'ID do Espaço',
    name: 'Nome',
    capacity: 'Capacidade',
    size: 'Tamanho',
    image: 'URL da Imagem',
    parking: 'Estacionamento',
    minimumHoursToCancel: 'Horas Mínimas para Cancelamento',
};

export default function AdminDashboard() {
    const router = useRouter();
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [darkMode, setDarkMode] = useState(false);

    const [venues, setVenues] = useState<Venue[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [currentPage, setCurrentPage] = useState(0);
    const [totalServerPages, setTotalServerPages] = useState(1);
    const [totalServerElements, setTotalServerElements] = useState(0);
    const itemsPerPage = 5;

    const [selectedVenue, setSelectedVenue] = useState<Venue | null>(null);
    const [isEditing, setIsEditing] = useState(false);
    const [editableVenueData, setEditableVenueData] = useState<Venue | null>(
        null,
    );

    useEffect(() => {
        document.documentElement.classList.toggle('dark', darkMode);
    }, [darkMode]);

    const fetchVenues = useCallback(
        async (page: number, size: number) => {
            try {
                setLoading(true);
                setError(null);
                const authToken = localStorage.getItem('token');

                if (!authToken) {
                    console.error(
                        'Token de autenticação não encontrado no localStorage.',
                    );
                    localStorage.removeItem('token');
                    router.push('/');
                    setError(
                        'Token de autenticação não encontrado. Por favor, faça login.',
                    );
                    setLoading(false);
                    return;
                }

                const response = await axios.get<VenueResponse>(
                    `http://localhost:8080/admin/venue?page=${page}&size=${size}`,
                    {
                        headers: {
                            'Content-Type': 'application/json',
                            Authorization: `Bearer ${authToken}`,
                        },
                    },
                );

                setVenues(response.data.content);
                setCurrentPage(response.data.number);
                setTotalServerPages(response.data.totalPages);
                setTotalServerElements(response.data.totalElements);
            } catch (err: any) {
                if (axios.isAxiosError(err) && err.response) {
                    if (err.response.status === 401) {
                        console.error(
                            'Erro 401: Não autorizado. Redirecionando para login.',
                        );
                        localStorage.removeItem('token');
                        router.push('/');
                        setError(
                            'Sessão expirada ou não autorizada. Por favor, faça login novamente.',
                        );
                    } else {
                        setError(
                            `HTTP error! status: ${err.response.status} - ${err.response.data?.message || err.message}`,
                        );
                    }
                } else {
                    setError(
                        err.message || 'Erro desconhecido ao carregar espaços.',
                    );
                }
                setVenues([]);
                setTotalServerPages(1);
                setTotalServerElements(0);
            } finally {
                setLoading(false);
            }
        },
        [router],
    );

    useEffect(() => {
        fetchVenues(currentPage, itemsPerPage);
    }, [fetchVenues, currentPage, itemsPerPage]);

    const openVenueModal = (venue: Venue) => {
        setSelectedVenue({ ...venue });
        setEditableVenueData({ ...venue });
        setIsEditing(false);
    };

    const closeVenueModal = () => {
        setSelectedVenue(null);
        setEditableVenueData(null);
        setIsEditing(false);
    };

    const toggleSidebar = () => setSidebarCollapsed((prev) => !prev);

    const updateEditableVenueField = (field: keyof Venue, value: any) => {
        setEditableVenueData((prev: Venue | null) => {
            if (!prev) return null;
            return {
                ...prev,
                [field]: value,
            };
        });
    };

    const deleteVenue = useCallback(
        async (venueId: string) => {
            const authToken = localStorage.getItem('token');
            if (!authToken) {
                alert('Você não está autenticado.');
                router.push('/');
                return;
            }

            const confirmDelete = window.confirm(
                `Tem certeza que deseja excluir o espaço ${selectedVenue?.name}?`,
            );
            if (!confirmDelete) return;

            try {
                const response = await axios.delete(
                    `http://localhost:8080/admin/venue/${venueId}`,
                    {
                        headers: {
                            Authorization: `Bearer ${authToken}`,
                        },
                        validateStatus: (status) =>
                            status >= 200 && status < 500,
                    },
                );

                if (response.status === 204) {
                    alert('Espaço excluído com sucesso!');
                    fetchVenues(currentPage, itemsPerPage);
                    closeVenueModal();
                    return;
                }

                if (response.status === 401) {
                    localStorage.removeItem('token');
                    alert(
                        'Sessão expirada ou não autorizada. Faça login novamente.',
                    );
                    router.push('/');
                    return;
                }

                if (response.status >= 400) {
                    const errorData = response.data;
                    throw new Error(
                        `Erro ao excluir espaço: status ${response.status} – ${errorData?.message || JSON.stringify(errorData) || 'Erro desconhecido.'}`,
                    );
                }
            } catch (err: any) {
                console.error('Erro ao excluir espaço:', err);
                if (axios.isAxiosError(err) && err.response) {
                    setError(err.response.data?.message || err.message);
                    alert(
                        `Falha ao excluir espaço: ${err.response.data?.message || err.message}`,
                    );
                } else {
                    setError(err.message || 'Erro desconhecido.');
                    alert(`Falha ao excluir espaço: ${err.message}`);
                }
            }
        },
        [router, fetchVenues, currentPage, itemsPerPage, selectedVenue?.name],
    );

    const saveVenueChanges = useCallback(async () => {
        if (!editableVenueData) return;

        const authToken = localStorage.getItem('token');
        if (!authToken) {
            alert('Você não está autenticado.');
            router.push('/');
            return;
        }

        try {
            const response = await axios.put(
                `http://localhost:8080/admin/venue/${editableVenueData.venueId}`,
                editableVenueData,
                {
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${authToken}`,
                    },
                    validateStatus: (status) => status >= 200 && status < 500,
                },
            );

            if (response.status >= 200 && response.status < 300) {
                alert('Alterações salvas com sucesso!');
                fetchVenues(currentPage, itemsPerPage);
                setIsEditing(false);
                setSelectedVenue(editableVenueData);
                return;
            }

            if (response.status === 401) {
                localStorage.removeItem('token');
                alert(
                    'Sessão expirada ou não autorizada. Faça login novamente.',
                );
                router.push('/');
                return;
            }

            if (response.status >= 400) {
                const errorData = response.data;
                throw new Error(
                    `Erro ao salvar alterações: status ${response.status} – ${errorData?.message || JSON.stringify(errorData) || 'Erro desconhecido.'}`,
                );
            }
        } catch (err: any) {
            console.error('Erro ao salvar alterações:', err);
            if (axios.isAxiosError(err) && err.response) {
                setError(err.response.data?.message || err.message);
                alert(
                    `Falha ao salvar alterações: ${err.response.data?.message || err.message}`,
                );
            } else {
                setError(err.message || 'Erro desconhecido.');
                alert(`Falha ao salvar alterações: ${err.message}`);
            }
        }
    }, [editableVenueData, router, fetchVenues, currentPage, itemsPerPage]);

    const paginate = (pageNumber: number) => {
        setCurrentPage(pageNumber);
        fetchVenues(pageNumber, itemsPerPage);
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
                                Selecione um espaço para visualizar os
                                cadastrados.
                            </p>
                        </>
                    )}
                </aside>

                {/* Navbar */}
                <main className="flex-1 bg-gray-200 dark:bg-gray-900 p-8">
                    <div className="flex justify-between items-center gap-5 mb-8">
                        <NavItem
                            icon={<LayoutGrid size={24} />}
                            label="Início"
                            onClick={() => router.push('/admin-dashboard')}
                        />
                        <NavItem icon={<User size={24} />} label="Perfil" />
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
                            onClick={() => {
                                localStorage.removeItem('token');
                                router.push('/');
                            }}
                        />
                    </div>

                    <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-md">
                        <h1 className="text-2xl font-bold mb-6 text-center">
                            Espaços Cadastrados
                        </h1>
                        {loading ? (
                            <div className="text-center py-10">
                                Carregando espaços...
                            </div>
                        ) : error ? (
                            <div className="text-center py-10 text-red-500">
                                Erro ao carregar espaços: {error}
                            </div>
                        ) : venues.length === 0 ? (
                            <div className="text-center py-10 text-gray-500 dark:text-gray-400">
                                Nenhum espaço encontrado.
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {venues.map((venue) => (
                                    <div
                                        key={venue.venueId}
                                        onClick={() => openVenueModal(venue)}
                                        className={`rounded-2xl p-6 shadow-md cursor-pointer hover:scale-105 bg-gray-600 text-white flex flex-col gap-4 transition-all`}
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="h-16 w-16 rounded-full bg-white flex items-center justify-center text-black font-bold text-lg">
                                                {venue.name
                                                    .charAt(0)
                                                    .toUpperCase()}
                                            </div>
                                            <div>
                                                <h2 className="text-xl font-bold">
                                                    {venue.name}
                                                </h2>
                                                <p className="text-sm">
                                                    {venueFieldLabels.size}:{' '}
                                                    {venue.size}
                                                </p>
                                            </div>
                                        </div>

                                        <div>
                                            <p>
                                                <span className="font-semibold">
                                                    {venueFieldLabels.capacity}:
                                                </span>{' '}
                                                {venue.capacity} pessoas
                                            </p>
                                            <p>
                                                <span className="font-semibold">
                                                    {venueFieldLabels.parking}:
                                                </span>{' '}
                                                {venue.parking
                                                    ? 'Disponível'
                                                    : 'Não Disponível'}
                                            </p>
                                            <p>
                                                <span className="font-semibold">
                                                    {
                                                        venueFieldLabels.minimumHoursToCancel
                                                    }
                                                    :
                                                </span>{' '}
                                                {venue.minimumHoursToCancel}{' '}
                                                horas
                                            </p>
                                        </div>
                                        {venue.image &&
                                            venue.image !== 'string' && (
                                                <img
                                                    src={venue.image}
                                                    alt={venue.name}
                                                    className="w-full h-40 object-cover rounded-lg mt-2"
                                                />
                                            )}
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Controles de Paginação */}
                        {totalServerPages > 1 && (
                            <div className="flex justify-center mt-8 gap-4">
                                <button
                                    onClick={() => paginate(currentPage - 1)}
                                    disabled={currentPage === 0 || loading}
                                    className="p-2 rounded-full bg-verde-t2m text-white disabled:opacity-50"
                                >
                                    <ChevronLeft size={20} />
                                </button>
                                {Array.from(
                                    { length: totalServerPages },
                                    (_, i) => (
                                        <button
                                            key={i}
                                            onClick={() => paginate(i)}
                                            disabled={loading}
                                            className={`px-4 py-2 rounded-full ${
                                                currentPage === i
                                                    ? 'bg-verde-t2m text-white'
                                                    : 'bg-gray-300 text-black dark:bg-gray-700 dark:text-white'
                                            }`}
                                        >
                                            {i + 1}
                                        </button>
                                    ),
                                )}
                                <button
                                    onClick={() => paginate(currentPage + 1)}
                                    disabled={
                                        currentPage === totalServerPages - 1 ||
                                        loading
                                    }
                                    className="p-2 rounded-full bg-verde-t2m text-white disabled:opacity-50"
                                >
                                    <ChevronRight size={20} />
                                </button>
                            </div>
                        )}
                    </div>
                </main>
            </div>

            {/* Modal do Espaço */}
            {selectedVenue && editableVenueData && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 w-full max-w-3xl relative">
                        <button
                            onClick={closeVenueModal}
                            className="absolute top-4 right-4 text-black dark:text-white hover:scale-110"
                        >
                            <X size={24} />
                        </button>

                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-2xl font-bold">
                                {selectedVenue.name}
                            </h2>
                            <div className="flex gap-2">
                                {isEditing ? (
                                    <button
                                        onClick={saveVenueChanges}
                                        className="p-2 rounded-full bg-verde-t2m hover:scale-110"
                                    >
                                        <Check size={20} />
                                    </button>
                                ) : (
                                    <button
                                        onClick={() => setIsEditing(true)}
                                        className="p-2 rounded-full hover:bg-black/20 dark:hover:bg-white/20"
                                    >
                                        <Pencil size={20} />
                                    </button>
                                )}
                                <button
                                    onClick={() =>
                                        deleteVenue(selectedVenue.venueId)
                                    }
                                    className="p-2 rounded-full hover:bg-red-600/20"
                                >
                                    <Trash2 size={20} />
                                </button>
                            </div>
                        </div>

                        <div className="space-y-2 mb-4">
                            {/* venueId - Sempre somente leitura */}
                            <div>
                                <strong className="capitalize">
                                    {venueFieldLabels.venueId}:
                                </strong>{' '}
                                <input
                                    type="text"
                                    value={selectedVenue.venueId}
                                    readOnly
                                    className="border rounded px-2 py-1 bg-gray-100 dark:bg-gray-700 w-full cursor-not-allowed"
                                />
                            </div>

                            {/* Nome */}
                            <div>
                                <strong className="capitalize">
                                    {venueFieldLabels.name}:
                                </strong>{' '}
                                {isEditing ? (
                                    <input
                                        type="text"
                                        value={editableVenueData.name}
                                        onChange={(e) =>
                                            updateEditableVenueField(
                                                'name',
                                                e.target.value,
                                            )
                                        }
                                        className="border rounded px-2 py-1 bg-white dark:bg-gray-700 w-full"
                                    />
                                ) : (
                                    <p className="border rounded px-2 py-1 bg-gray-100 dark:bg-gray-700 w-full">
                                        {selectedVenue.name}
                                    </p>
                                )}
                            </div>

                            {/* Capacidade */}
                            <div>
                                <strong className="capitalize">
                                    {venueFieldLabels.capacity}:
                                </strong>{' '}
                                {isEditing ? (
                                    <input
                                        type="text"
                                        value={editableVenueData.capacity}
                                        onChange={(e) =>
                                            updateEditableVenueField(
                                                'capacity',
                                                e.target.value,
                                            )
                                        }
                                        className="border rounded px-2 py-1 bg-white dark:bg-gray-700 w-full"
                                    />
                                ) : (
                                    <p className="border rounded px-2 py-1 bg-gray-100 dark:bg-gray-700 w-full">
                                        {selectedVenue.capacity} pessoas
                                    </p>
                                )}
                            </div>

                            {/* Tamanho */}
                            <div>
                                <strong className="capitalize">
                                    {venueFieldLabels.size}:
                                </strong>{' '}
                                {isEditing ? (
                                    <input
                                        type="text"
                                        value={editableVenueData.size}
                                        onChange={(e) =>
                                            updateEditableVenueField(
                                                'size',
                                                e.target.value,
                                            )
                                        }
                                        className="border rounded px-2 py-1 bg-white dark:bg-gray-700 w-full"
                                    />
                                ) : (
                                    <p className="border rounded px-2 py-1 bg-gray-100 dark:bg-gray-700 w-full">
                                        {selectedVenue.size}
                                    </p>
                                )}
                            </div>

                            {/* Estacionamento */}
                            <div>
                                <strong className="capitalize">
                                    {venueFieldLabels.parking}:
                                </strong>{' '}
                                {isEditing ? (
                                    <input
                                        type="checkbox"
                                        checked={editableVenueData.parking}
                                        onChange={(e) =>
                                            updateEditableVenueField(
                                                'parking',
                                                e.target.checked,
                                            )
                                        }
                                        className="ml-2 w-5 h-5"
                                    />
                                ) : (
                                    <p className="border rounded px-2 py-1 bg-gray-100 dark:bg-gray-700 w-full">
                                        {selectedVenue.parking ? 'Sim' : 'Não'}
                                    </p>
                                )}
                            </div>

                            {/* Horas Mínimas para Cancelamento - Não editável */}
                            <div>
                                <strong className="capitalize">
                                    {venueFieldLabels.minimumHoursToCancel}:
                                </strong>{' '}
                                <input
                                    type="text"
                                    value={selectedVenue.minimumHoursToCancel}
                                    readOnly
                                    className="border rounded px-2 py-1 bg-gray-100 dark:bg-gray-700 w-full cursor-not-allowed"
                                />
                            </div>
                        </div>

                        {/* Imagem do espaço */}
                        {editableVenueData.image &&
                            editableVenueData.image !== 'string' && (
                                <div className="mb-4">
                                    <strong className="capitalize">
                                        {venueFieldLabels.image}:
                                    </strong>{' '}
                                    {isEditing ? (
                                        <input
                                            type="text"
                                            value={editableVenueData.image}
                                            onChange={(e) =>
                                                updateEditableVenueField(
                                                    'image',
                                                    e.target.value,
                                                )
                                            }
                                            className="border rounded px-2 py-1 bg-white dark:bg-gray-700 w-full"
                                        />
                                    ) : (
                                        <img
                                            src={selectedVenue.image}
                                            alt={selectedVenue.name}
                                            className="h-40 rounded-lg object-cover mt-2 w-full"
                                        />
                                    )}
                                </div>
                            )}
                    </div>
                </div>
            )}
        </div>
    );
}
