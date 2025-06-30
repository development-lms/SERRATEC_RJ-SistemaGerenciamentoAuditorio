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
    X,
    Plus,
    Minus,
    Trash2,
    Check,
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

const empresasIniciais = [
    {
        id: 1,
        nome: 'Test To Market LTDA',
        cnpj: '00.000.000/0001-00',
        telefone: '(21) 90000-0000',
        logo: '/img/logoT2M.png',
        horasUtilizadas: 8,
        limiteHoras: 12,
        cor: 'bg-green-500',
        gestores: ['Ana Silva', 'Carlos Souza'],
        colaboradores: ['Bruno Lima', 'Fernanda Costa'],
    },
    {
        id: 2,
        nome: 'Serratec',
        cnpj: '11.111.111/0001-11',
        telefone: '(21) 91111-1111',
        logo: '/img/logoserratec.png',
        horasUtilizadas: 4,
        limiteHoras: 10,
        cor: 'bg-blue-500',
        gestores: ['Lucas Pereira'],
        colaboradores: ['Mariana Gomes'],
    },
    {
        id: 3,
        nome: 'Brisa',
        cnpj: '22.222.222/0001-22',
        telefone: '(21) 92222-2222',
        logo: '/img/logobrisa.png',
        horasUtilizadas: 11,
        limiteHoras: 15,
        cor: 'bg-blue-800',
        gestores: ['Rafael Dias'],
        colaboradores: ['Gabriela Rocha'],
    },
    {
        id: 4,
        nome: 'Orange Business',
        cnpj: '33.333.333/0001-33',
        telefone: '(21) 93333-3333',
        logo: '/img/logoorange.png',
        horasUtilizadas: 6,
        limiteHoras: 14,
        cor: 'bg-orange-500',
        gestores: ['Juliana Fernandes'],
        colaboradores: ['André Silva'],
    },
];

export default function AdminDashboard() {
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [darkMode, setDarkMode] = useState(false);
    const [empresas, setEmpresas] = useState(empresasIniciais);
    const [empresaSelecionada, setEmpresaSelecionada] = useState<any>(null);
    const [modoEdicao, setModoEdicao] = useState(false);
    const [editandoNome, setEditandoNome] = useState<{
        tipo: 'gestor' | 'colaborador';
        nome: string;
    } | null>(null);

    const router = useRouter();

    useEffect(() => {
        document.documentElement.classList.toggle('dark', darkMode);
    }, [darkMode]);

    const abrirModal = (empresa: any) => {
        setEmpresaSelecionada({ ...empresa });
        setModoEdicao(false);
    };

    const fecharModal = () => {
        setEmpresaSelecionada(null);
        setEditandoNome(null);
    };

    const toggleSidebar = () => setSidebarCollapsed((prev) => !prev);
    const toggleDarkMode = () => setDarkMode((prev) => !prev);

    const alterarLimiteHoras = (delta: number) => {
        setEmpresaSelecionada((prev: any) => ({
            ...prev,
            limiteHoras: Math.max(0, prev.limiteHoras + delta),
        }));
    };

    const atualizarCampo = (campo: string, valor: string) => {
        setEmpresaSelecionada((prev: any) => ({
            ...prev,
            [campo]: valor,
        }));
    };

    const excluirEmpresa = () => {
        setEmpresas(empresas.filter((e) => e.id !== empresaSelecionada.id));
        fecharModal();
    };

    const excluirGestor = (nome: string) => {
        setEmpresaSelecionada((prev: any) => ({
            ...prev,
            gestores: prev.gestores.filter((g: string) => g !== nome),
        }));
    };

    const excluirColaborador = (nome: string) => {
        setEmpresaSelecionada((prev: any) => ({
            ...prev,
            colaboradores: prev.colaboradores.filter((c: string) => c !== nome),
        }));
    };

    const salvarAlteracoes = () => {
        setEmpresas((prev) =>
            prev.map((e) =>
                e.id === empresaSelecionada.id ? empresaSelecionada : e,
            ),
        );
        setModoEdicao(false);
    };

    const salvarNomeEditado = (novoNome: string) => {
        if (!editandoNome) return;

        const tipo = editandoNome.tipo;
        const lista = tipo === 'gestor' ? 'gestores' : 'colaboradores';

        setEmpresaSelecionada((prev: any) => ({
            ...prev,
            [lista]: prev[lista].map((nome: string) =>
                nome === editandoNome.nome ? novoNome : nome,
            ),
        }));

        setEditandoNome(null);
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
                            onClick={() => router.push('/')}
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
                                    onClick={() => abrirModal(empresa)}
                                    className={`rounded-2xl p-6 shadow-md ${empresa.cor} text-white cursor-pointer hover:scale-105 transition`}
                                >
                                    <div className="flex items-center gap-4">
                                        <img
                                            src={empresa.logo}
                                            alt="Logo"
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
                                            {empresa.limiteHoras} horas
                                        </p>
                                        <p>
                                            <span className="font-semibold">
                                                Horas utilizadas:
                                            </span>{' '}
                                            {empresa.horasUtilizadas} horas
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </main>
            </div>

            {/* Modal da Empresa */}
            {empresaSelecionada && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 w-full max-w-2xl relative overflow-y-auto max-h-[90vh]">
                        <button
                            className="absolute top-4 right-4"
                            onClick={fecharModal}
                        >
                            <X />
                        </button>

                        <div className="flex flex-col items-center mb-4">
                            <img
                                src={empresaSelecionada.logo}
                                alt="Logo"
                                className="w-28 h-28 rounded-full bg-white p-2 shadow-md"
                            />
                        </div>

                        <h2 className="text-2xl font-bold mb-4 text-center">
                            {empresaSelecionada.nome}
                        </h2>

                        <div className="space-y-3">
                            {['nome', 'cnpj', 'telefone'].map((campo) => (
                                <div key={campo}>
                                    <label className="block font-semibold mb-1 capitalize">
                                        {campo}:
                                    </label>
                                    <input
                                        type="text"
                                        value={empresaSelecionada[campo]}
                                        onChange={(e) =>
                                            atualizarCampo(
                                                campo,
                                                e.target.value,
                                            )
                                        }
                                        readOnly={!modoEdicao}
                                        className="w-full p-2 rounded-lg bg-gray-100 dark:bg-gray-700"
                                    />
                                </div>
                            ))}

                            <div>
                                <label className="block font-semibold mb-1">
                                    Limite mensal de horas:
                                </label>
                                <div className="flex items-center gap-2">
                                    <button
                                        onClick={() => alterarLimiteHoras(-1)}
                                        className="bg-red-500 p-1 rounded-full text-white"
                                    >
                                        <Minus size={16} />
                                    </button>
                                    <span>
                                        {empresaSelecionada.limiteHoras} horas
                                    </span>
                                    <button
                                        onClick={() => alterarLimiteHoras(1)}
                                        className="bg-green-500 p-1 rounded-full text-white"
                                    >
                                        <Plus size={16} />
                                    </button>
                                </div>
                            </div>

                            <p>
                                <span className="font-semibold">
                                    Horas utilizadas:
                                </span>{' '}
                                {empresaSelecionada.horasUtilizadas} horas
                            </p>

                            <div>
                                <h3 className="text-lg font-semibold mb-1">
                                    Gestores
                                </h3>
                                {empresaSelecionada.gestores.map(
                                    (gestor: string) => (
                                        <div
                                            key={gestor}
                                            className="flex justify-between items-center bg-gray-100 dark:bg-gray-700 p-2 rounded-lg mb-1"
                                        >
                                            {editandoNome?.nome === gestor &&
                                            editandoNome?.tipo === 'gestor' ? (
                                                <input
                                                    type="text"
                                                    autoFocus
                                                    defaultValue={gestor}
                                                    onBlur={(e) =>
                                                        salvarNomeEditado(
                                                            e.target.value,
                                                        )
                                                    }
                                                    onKeyDown={(e) => {
                                                        if (e.key === 'Enter')
                                                            salvarNomeEditado(
                                                                (
                                                                    e.target as HTMLInputElement
                                                                ).value,
                                                            );
                                                    }}
                                                    className="flex-1 p-1 rounded bg-white dark:bg-gray-600"
                                                />
                                            ) : (
                                                <span>{gestor}</span>
                                            )}
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() =>
                                                        excluirGestor(gestor)
                                                    }
                                                    className="bg-red-500 p-1 rounded-full text-white"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                                <button
                                                    onClick={() =>
                                                        setEditandoNome({
                                                            tipo: 'gestor',
                                                            nome: gestor,
                                                        })
                                                    }
                                                    className="bg-verde-t2m p-1 rounded-full text-white"
                                                >
                                                    <Pencil size={16} />
                                                </button>
                                            </div>
                                        </div>
                                    ),
                                )}
                            </div>

                            <div>
                                <h3 className="text-lg font-semibold mb-1">
                                    Colaboradores
                                </h3>
                                {empresaSelecionada.colaboradores.map(
                                    (colaborador: string) => (
                                        <div
                                            key={colaborador}
                                            className="flex justify-between items-center bg-gray-100 dark:bg-gray-700 p-2 rounded-lg mb-1"
                                        >
                                            {editandoNome?.nome ===
                                                colaborador &&
                                            editandoNome?.tipo ===
                                                'colaborador' ? (
                                                <input
                                                    type="text"
                                                    autoFocus
                                                    defaultValue={colaborador}
                                                    onBlur={(e) =>
                                                        salvarNomeEditado(
                                                            e.target.value,
                                                        )
                                                    }
                                                    onKeyDown={(e) => {
                                                        if (e.key === 'Enter')
                                                            salvarNomeEditado(
                                                                (
                                                                    e.target as HTMLInputElement
                                                                ).value,
                                                            );
                                                    }}
                                                    className="flex-1 p-1 rounded bg-white dark:bg-gray-600"
                                                />
                                            ) : (
                                                <span>{colaborador}</span>
                                            )}
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() =>
                                                        excluirColaborador(
                                                            colaborador,
                                                        )
                                                    }
                                                    className="bg-red-500 p-1 rounded-full text-white"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                                <button
                                                    onClick={() =>
                                                        setEditandoNome({
                                                            tipo: 'colaborador',
                                                            nome: colaborador,
                                                        })
                                                    }
                                                    className="bg-verde-t2m p-1 rounded-full text-white"
                                                >
                                                    <Pencil size={16} />
                                                </button>
                                            </div>
                                        </div>
                                    ),
                                )}
                            </div>
                        </div>

                        <div className="flex justify-between mt-6">
                            <button
                                onClick={excluirEmpresa}
                                className="bg-red-600 text-white py-2 px-4 rounded-lg hover:brightness-110"
                            >
                                Excluir Empresa
                            </button>

                            {modoEdicao ? (
                                <button
                                    onClick={salvarAlteracoes}
                                    className="bg-verde-t2m text-white py-2 px-4 rounded-lg hover:brightness-110"
                                >
                                    Salvar Alterações
                                </button>
                            ) : (
                                <button
                                    onClick={() => setModoEdicao(true)}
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
