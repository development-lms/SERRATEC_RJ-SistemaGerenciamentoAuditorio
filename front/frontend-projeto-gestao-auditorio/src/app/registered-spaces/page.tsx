'use client';

import React, { useState, useEffect, useCallback } from 'react';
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
    X,
    Pencil,
    Trash2,
    Check,
    Plus,
    ChevronLeft,
    ChevronRight,
} from 'lucide-react';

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

export default function AdminDashboard() {
    const router = useRouter();
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [venues, setVenues] = useState<Venue[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [filtro, setFiltro] = useState('Todos');
    const [currentPage, setCurrentPage] = useState(0);
    const [totalServerPages, setTotalServerPages] = useState(1);
    const [totalServerElements, setTotalServerElements] = useState(0);
    const itemsPerPage = 5;

    const [venueSelecionado, setVenueSelecionado] = useState<Venue | null>(
        null,
    );
    const [editando, setEditando] = useState(false);
    const [dadosEditaveis, setDadosEditaveis] = useState<any>({});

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

                const response = await fetch(
                    `http://localhost:8080/admin/venue?page=${page}&size=${size}`,
                    {
                        method: 'GET',
                        headers: {
                            'Content-Type': 'application/json',
                            Authorization: `Bearer ${authToken}`,
                        },
                    },
                );

                if (!response.ok) {
                    if (response.status === 401) {
                        console.error(
                            'Erro 401: Não autorizado. Redirecionando para login.',
                        );
                        localStorage.removeItem('token');
                        router.push('/');
                        throw new Error(
                            'Sessão expirada ou não autorizada. Por favor, faça login novamente.',
                        );
                    }
                    throw new Error(`HTTP error! status: ${response.status}`);
                }

                const data: VenueResponse = await response.json();
                setVenues(data.content);
                setCurrentPage(data.number);
                setTotalServerPages(data.totalPages);
                setTotalServerElements(data.totalElements);
            } catch (err: any) {
                setError(err.message);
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

    const toggleSidebar = () => setSidebarCollapsed((prev) => !prev);

    const getVenueType = (name: string): string => {
        if (name.toLowerCase().includes('coworking')) return 'Coworking';
        if (
            name.toLowerCase().includes('auditório') ||
            name.toLowerCase().includes('auditorio')
        )
            return 'Auditório';
        if (name.toLowerCase().includes('sala')) return 'Sala de Reunião';
        return 'Outros';
    };

    const allVenueTypes = Array.from(
        new Set(venues.map((venue) => getVenueType(venue.name))),
    );
    const todosOsFiltros = ['Todos', ...allVenueTypes];

    const venuesFiltrados = venues.filter((venue) => {
        if (filtro === 'Todos') {
            return true;
        }
        return getVenueType(venue.name) === filtro;
    });

    const handleExcluir = (id: string) => {
        setVenues((prev) => prev.filter((venue) => venue.venueId !== id));
        setVenueSelecionado(null);
    };

    const handleSalvarEdicao = () => {
        setVenues((prev) =>
            prev.map((venue) =>
                venue.venueId === dadosEditaveis.venueId
                    ? dadosEditaveis
                    : venue,
            ),
        );
        setVenueSelecionado(dadosEditaveis);
        setEditando(false);
    };

    const handleEditarCampo = (campo: string, valor: any) => {
        setDadosEditaveis({ ...dadosEditaveis, [campo]: valor });
    };

    const paginate = (pageNumber: number) => {
        fetchVenues(pageNumber, itemsPerPage);
    };

    return (
        <div className="flex flex-col min-h-screen bg-gray-100 dark:bg-gray-900 text-black dark:text-white">
            <div className="flex flex-1">
                {/* Sidebar */}
                <aside
                    className={`bg-verde-t2m dark:bg-gray-800 ${
                        sidebarCollapsed ? 'w-16' : 'w-64'
                    } p-6 flex flex-col items-center relative transition-all`}
                >
                    <button
                        onClick={toggleSidebar}
                        className="absolute top-4 right-4 hover:scale-110"
                    >
                        <Menu size={28} />
                    </button>

                    <div className="flex items-center mb-8">
                        {!sidebarCollapsed && (
                            <img
                                src={'/img/logot2m(2).png'}
                                alt="T2M logo"
                                className="h-28"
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
                            onClick={() => router.push('/')}
                        />
                    </div>

                    <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-md">
                        <h1 className="text-2xl font-bold mb-6 text-center">
                            Espaços Cadastrados{' '}
                            {filtro !== 'Todos' ? `- ${filtro}` : ''}
                        </h1>

                        <div className="flex justify-center gap-4 mb-6 flex-wrap">
                            {todosOsFiltros.map((tipo) => (
                                <button
                                    key={tipo}
                                    onClick={() => {
                                        setFiltro(tipo);
                                        setCurrentPage(0);
                                        fetchVenues(0, itemsPerPage);
                                    }}
                                    className={`px-4 py-2 rounded-full border ${
                                        filtro === tipo
                                            ? 'bg-verde-t2m text-white'
                                            : 'bg-white dark:bg-black text-black dark:text-white'
                                    } hover:scale-105 transition`}
                                >
                                    {tipo}
                                </button>
                            ))}
                        </div>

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
                                Nenhum espaço encontrado para este filtro.
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {venuesFiltrados.map((venue) => (
                                    <div
                                        key={venue.venueId}
                                        onClick={() => {
                                            setVenueSelecionado(venue);
                                            setDadosEditaveis(venue);
                                            setEditando(false);
                                        }}
                                        className={`rounded-2xl p-6 shadow-md cursor-pointer hover:scale-105 bg-gray-600 text-white flex flex-col gap-4 transition-all`}
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="h-16 w-16 rounded-full bg-white flex items-center justify-center text-black font-bold text-lg">
                                                {venue.name.charAt(0)}
                                            </div>
                                            <div>
                                                <h2 className="text-xl font-bold">
                                                    {venue.name}
                                                </h2>
                                                <p className="text-sm">
                                                    Tamanho: {venue.size}
                                                </p>
                                            </div>
                                        </div>

                                        <div>
                                            <p>
                                                <span className="font-semibold">
                                                    Capacidade:
                                                </span>{' '}
                                                {venue.capacity} pessoas
                                            </p>
                                            <p>
                                                <span className="font-semibold">
                                                    Estacionamento:
                                                </span>{' '}
                                                {venue.parking
                                                    ? 'Disponível'
                                                    : 'Não Disponível'}
                                            </p>
                                            <p>
                                                <span className="font-semibold">
                                                    Cancelamento Mínimo:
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

            {/* Modal */}
            {venueSelecionado && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 w-full max-w-3xl relative">
                        <button
                            onClick={() => setVenueSelecionado(null)}
                            className="absolute top-4 right-4 text-black dark:text-white hover:scale-110"
                        >
                            <X size={24} />
                        </button>

                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-2xl font-bold">
                                {dadosEditaveis.name}
                            </h2>
                            <div className="flex gap-2">
                                {editando ? (
                                    <button
                                        onClick={handleSalvarEdicao}
                                        className="p-2 rounded-full bg-verde-t2m hover:scale-110"
                                    >
                                        <Check size={20} />
                                    </button>
                                ) : (
                                    <button
                                        onClick={() => setEditando(true)}
                                        className="p-2 rounded-full hover:bg-black/20 dark:hover:bg-white/20"
                                    >
                                        <Pencil size={20} />
                                    </button>
                                )}
                                <button
                                    onClick={() =>
                                        handleExcluir(dadosEditaveis.venueId)
                                    }
                                    className="p-2 rounded-full hover:bg-red-600/20"
                                >
                                    <Trash2 size={20} />
                                </button>
                            </div>
                        </div>

                        <div className="space-y-2 mb-4">
                            <div>
                                <strong className="capitalize">Nome:</strong>{' '}
                                {editando ? (
                                    <input
                                        type="text"
                                        value={dadosEditaveis.name}
                                        onChange={(e) =>
                                            handleEditarCampo(
                                                'name',
                                                e.target.value,
                                            )
                                        }
                                        className="border rounded px-2 py-1 bg-white dark:bg-gray-700"
                                    />
                                ) : (
                                    dadosEditaveis.name
                                )}
                            </div>
                            <div>
                                <strong className="capitalize">
                                    Capacidade:
                                </strong>{' '}
                                {editando ? (
                                    <input
                                        type="text"
                                        value={dadosEditaveis.capacity}
                                        onChange={(e) =>
                                            handleEditarCampo(
                                                'capacity',
                                                e.target.value,
                                            )
                                        }
                                        className="border rounded px-2 py-1 bg-white dark:bg-gray-700"
                                    />
                                ) : (
                                    `${dadosEditaveis.capacity} pessoas`
                                )}
                            </div>
                            <div>
                                <strong className="capitalize">Tamanho:</strong>{' '}
                                {editando ? (
                                    <input
                                        type="text"
                                        value={dadosEditaveis.size}
                                        onChange={(e) =>
                                            handleEditarCampo(
                                                'size',
                                                e.target.value,
                                            )
                                        }
                                        className="border rounded px-2 py-1 bg-white dark:bg-gray-700"
                                    />
                                ) : (
                                    dadosEditaveis.size
                                )}
                            </div>
                            <div>
                                <strong className="capitalize">
                                    Estacionamento:
                                </strong>{' '}
                                {editando ? (
                                    <input
                                        type="checkbox"
                                        checked={dadosEditaveis.parking}
                                        onChange={(e) =>
                                            handleEditarCampo(
                                                'parking',
                                                e.target.checked,
                                            )
                                        }
                                        className="ml-2"
                                    />
                                ) : dadosEditaveis.parking ? (
                                    'Sim'
                                ) : (
                                    'Não'
                                )}
                            </div>
                            <div>
                                <strong className="capitalize">
                                    Mínimo de Horas para Cancelar:
                                </strong>{' '}
                                {editando ? (
                                    <input
                                        type="number"
                                        value={
                                            dadosEditaveis.minimumHoursToCancel
                                        }
                                        onChange={(e) =>
                                            handleEditarCampo(
                                                'minimumHoursToCancel',
                                                Number(e.target.value),
                                            )
                                        }
                                        className="border rounded px-2 py-1 bg-white dark:bg-gray-700"
                                    />
                                ) : (
                                    `${dadosEditaveis.minimumHoursToCancel} horas`
                                )}
                            </div>
                        </div>

                        {/* Imagem do espaço */}
                        {dadosEditaveis.image &&
                            dadosEditaveis.image !== 'string' && (
                                <div className="mb-4">
                                    <strong className="capitalize">
                                        Imagem:
                                    </strong>{' '}
                                    {editando ? (
                                        <input
                                            type="text"
                                            value={dadosEditaveis.image}
                                            onChange={(e) =>
                                                handleEditarCampo(
                                                    'image',
                                                    e.target.value,
                                                )
                                            }
                                            className="border rounded px-2 py-1 bg-white dark:bg-gray-700 w-full"
                                        />
                                    ) : (
                                        <img
                                            src={dadosEditaveis.image}
                                            alt={dadosEditaveis.name}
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
