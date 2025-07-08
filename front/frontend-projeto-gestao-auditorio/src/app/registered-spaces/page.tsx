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
    X,
    Pencil,
    Trash2,
    Check,
    Plus,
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
    const [filtro, setFiltro] = useState('Coworking');
    const [espacos, setEspacos] = useState([
        {
            id: 1,
            nome: 'Coworking A',
            tipo: 'Coworking',
            capacidade: 15,
            localizacao: 'Andar X - Sala Y',
            cor: 'bg-green-500',
            horario: '08:00 - 18:00',
            imagens: ['/img/coworking1.jpg', '/img/coworking2.jpg'],
            equipamentos: ['Projetor', 'TV', 'Lousa'],
            servicos: ['Café', 'Wi-Fi', 'Impressão'],
            disponibilidade: 'Disponível de segunda a sexta',
        },
        {
            id: 2,
            nome: 'Auditório Master',
            tipo: 'Auditório',
            capacidade: 100,
            localizacao: 'Térreo - Sala Y',
            cor: 'bg-blue-500',
            horario: '09:00 - 20:00',
            imagens: ['/img/auditorio1.jpg', '/img/auditorio2.jpg'],
            equipamentos: ['Projetor', 'Microfone'],
            servicos: ['Café', 'Wi-Fi'],
            disponibilidade: 'Disponível todos os dias',
        },
        {
            id: 3,
            nome: 'Sala Reunião Omega',
            tipo: 'Sala de Reunião',
            capacidade: 8,
            localizacao: 'Andar X - Sala Y',
            cor: 'bg-purple-600',
            horario: '08:00 - 18:00',
            imagens: ['/img/sala1.jpg', '/img/sala2.jpg'],
            equipamentos: ['TV', 'Lousa'],
            servicos: ['Wi-Fi', 'Impressão'],
            disponibilidade: 'Disponível de segunda a sexta',
        },
        {
            id: 4,
            nome: 'Coworking Beta',
            tipo: 'Coworking',
            capacidade: 10,
            localizacao: 'Andar X - Sala Y',
            cor: 'bg-orange-500',
            horario: '08:00 - 18:00',
            imagens: ['/img/coworking3.jpg', '/img/coworking4.jpg'],
            equipamentos: ['Projetor', 'Lousa'],
            servicos: ['Café', 'Wi-Fi'],
            disponibilidade: 'Disponível de segunda a sexta',
        },
        {
            id: 5,
            nome: 'Auditório Plus',
            tipo: 'Auditório',
            capacidade: 150,
            localizacao: 'Subsolo - Sala B',
            cor: 'bg-blue-800',
            horario: '09:00 - 22:00',
            imagens: ['/img/auditorio3.jpg', '/img/auditorio4.jpg'],
            equipamentos: ['Projetor', 'Microfone', 'Palco'],
            servicos: ['Café', 'Wi-Fi', 'Impressão'],
            disponibilidade: 'Disponível todos os dias',
        },
        {
            id: 6,
            nome: 'Sala Reunião Delta',
            tipo: 'Sala de Reunião',
            capacidade: 6,
            localizacao: 'Andar 2 - Sala 202',
            cor: 'bg-pink-600',
            horario: '08:00 - 18:00',
            imagens: ['/img/sala3.jpg', '/img/sala4.jpg'],
            equipamentos: ['TV', 'Lousa'],
            servicos: ['Café', 'Wi-Fi'],
            disponibilidade: 'Disponível de segunda a sexta',
        },
    ]);

    const [espacoSelecionado, setEspacoSelecionado] = useState<any>(null);
    const [editando, setEditando] = useState(false);
    const [dadosEditaveis, setDadosEditaveis] = useState<any>({});

    const toggleSidebar = () => setSidebarCollapsed((prev) => !prev);

    const espacosFiltrados = espacos.filter((espaco) => espaco.tipo === filtro);

    const handleExcluir = (id: number) => {
        setEspacos((prev) => prev.filter((espaco) => espaco.id !== id));
        setEspacoSelecionado(null);
    };

    const handleSalvarEdicao = () => {
        setEspacos((prev) =>
            prev.map((espaco) =>
                espaco.id === dadosEditaveis.id ? dadosEditaveis : espaco,
            ),
        );
        setEspacoSelecionado(dadosEditaveis);
        setEditando(false);
    };

    const handleEditarCampo = (campo: string, valor: any) => {
        setDadosEditaveis({ ...dadosEditaveis, [campo]: valor });
    };

    const handleEditarLista = (campo: string, index: number, valor: string) => {
        const novaLista = [...dadosEditaveis[campo]];
        novaLista[index] = valor;
        handleEditarCampo(campo, novaLista);
    };

    const handleAdicionarItem = (campo: string) => {
        const novaLista = [...dadosEditaveis[campo], ''];
        handleEditarCampo(campo, novaLista);
    };

    const handleRemoverItem = (campo: string, index: number) => {
        const novaLista = [...dadosEditaveis[campo]];
        novaLista.splice(index, 1);
        handleEditarCampo(campo, novaLista);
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
                            Espaços Cadastrados - {filtro}
                        </h1>

                        <div className="flex justify-center gap-4 mb-6">
                            {['Coworking', 'Auditório', 'Sala de Reunião'].map(
                                (tipo) => (
                                    <button
                                        key={tipo}
                                        onClick={() => setFiltro(tipo)}
                                        className={`px-4 py-2 rounded-full border ${
                                            filtro === tipo
                                                ? 'bg-verde-t2m text-white'
                                                : 'bg-white dark:bg-black text-black dark:text-white'
                                        } hover:scale-105 transition`}
                                    >
                                        {tipo}
                                    </button>
                                ),
                            )}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {espacosFiltrados.map((espaco) => (
                                <div
                                    key={espaco.id}
                                    onClick={() => {
                                        setEspacoSelecionado(espaco);
                                        setDadosEditaveis(espaco);
                                        setEditando(false);
                                    }}
                                    className={`rounded-2xl p-6 shadow-md cursor-pointer hover:scale-105 ${
                                        espaco.cor
                                    } text-white flex flex-col gap-4 transition-all`}
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="h-16 w-16 rounded-full bg-white flex items-center justify-center text-black font-bold text-lg">
                                            {espaco.tipo.charAt(0)}
                                        </div>
                                        <div>
                                            <h2 className="text-xl font-bold">
                                                {espaco.nome}
                                            </h2>
                                            <p className="text-sm">
                                                {espaco.localizacao}
                                            </p>
                                        </div>
                                    </div>

                                    <div>
                                        <p>
                                            <span className="font-semibold">
                                                Capacidade:
                                            </span>{' '}
                                            {espaco.capacidade} pessoas
                                        </p>
                                        <p>
                                            <span className="font-semibold">
                                                Tipo:
                                            </span>{' '}
                                            {espaco.tipo}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </main>
            </div>

            {/* Modal */}
            {espacoSelecionado && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 w-full max-w-3xl relative">
                        <button
                            onClick={() => setEspacoSelecionado(null)}
                            className="absolute top-4 right-4 text-black dark:text-white hover:scale-110"
                        >
                            <X size={24} />
                        </button>

                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-2xl font-bold">
                                {dadosEditaveis.nome}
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
                                        handleExcluir(dadosEditaveis.id)
                                    }
                                    className="p-2 rounded-full hover:bg-red-600/20"
                                >
                                    <Trash2 size={20} />
                                </button>
                            </div>
                        </div>

                        <div className="space-y-2 mb-4">
                            {[
                                'nome',
                                'capacidade',
                                'localizacao',
                                'horario',
                                'disponibilidade',
                            ].map((campo) => (
                                <div key={campo}>
                                    <strong className="capitalize">
                                        {campo}:
                                    </strong>{' '}
                                    {editando ? (
                                        <input
                                            type={
                                                campo === 'capacidade'
                                                    ? 'number'
                                                    : 'text'
                                            }
                                            value={dadosEditaveis[campo]}
                                            onChange={(e) =>
                                                handleEditarCampo(
                                                    campo,
                                                    campo === 'capacidade'
                                                        ? Number(e.target.value)
                                                        : e.target.value,
                                                )
                                            }
                                            className="border rounded px-2 py-1 bg-white dark:bg-gray-700"
                                        />
                                    ) : (
                                        dadosEditaveis[campo]
                                    )}
                                </div>
                            ))}
                        </div>

                        {/* Imagens */}
                        <div className="flex gap-4 overflow-x-auto mb-4">
                            {dadosEditaveis.imagens.map(
                                (src: string, index: number) => (
                                    <img
                                        key={index}
                                        src={src}
                                        alt="Imagem do espaço"
                                        className="h-32 rounded-lg object-cover"
                                    />
                                ),
                            )}
                        </div>

                        {/* Equipamentos e Serviços */}
                        <div className="flex flex-col sm:flex-row gap-6">
                            {['equipamentos', 'servicos'].map((campo) => (
                                <div key={campo}>
                                    <div className="flex items-center justify-between mb-2">
                                        <h3 className="font-semibold">
                                            {campo === 'equipamentos'
                                                ? 'Equipamentos'
                                                : 'Serviços Disponíveis'}
                                            :
                                        </h3>
                                        {editando && (
                                            <button
                                                onClick={() =>
                                                    handleAdicionarItem(campo)
                                                }
                                                className="hover:scale-110"
                                            >
                                                <Plus size={18} />
                                            </button>
                                        )}
                                    </div>
                                    <ul className="list-disc ml-5 space-y-1">
                                        {dadosEditaveis[campo].map(
                                            (item: string, index: number) => (
                                                <li
                                                    key={index}
                                                    className="flex items-center gap-2"
                                                >
                                                    {editando ? (
                                                        <>
                                                            <input
                                                                type="text"
                                                                value={item}
                                                                onChange={(e) =>
                                                                    handleEditarLista(
                                                                        campo,
                                                                        index,
                                                                        e.target
                                                                            .value,
                                                                    )
                                                                }
                                                                className="border rounded px-2 py-1 bg-white dark:bg-gray-700"
                                                            />
                                                            <button
                                                                onClick={() =>
                                                                    handleRemoverItem(
                                                                        campo,
                                                                        index,
                                                                    )
                                                                }
                                                                className="text-red-500 hover:scale-110"
                                                            >
                                                                <Trash2
                                                                    size={16}
                                                                />
                                                            </button>
                                                        </>
                                                    ) : (
                                                        item
                                                    )}
                                                </li>
                                            ),
                                        )}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
