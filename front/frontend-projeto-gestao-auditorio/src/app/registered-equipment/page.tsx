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
    Pencil,
    X,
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

const equipamentosIniciais = [
    'TV',
    'Monitor de Alta Resolução',
    'Webcam',
    'Microfone',
    'Caixas de Som',
    'Mini PC ou Notebook Integrado',
    'Sistema de Espelhamento de Tela',
    'Projetor',
    'Lousa de Vidro ou Quadro Branco',
    'Marcadores para Lousa',
    'Flip Chart',
    'Extensões de Tomada e Filtros de Linha',
    'Adaptadores de Conexão',
    'Iluminação Direcional Suave',
    'Cadeiras Ergonômicas',
    'Máquina de Café',
];

export default function DashboardEquipamentos() {
    const router = useRouter();
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [darkMode, setDarkMode] = useState(false);
    const [equipamentos, setEquipamentos] = useState(
        equipamentosIniciais.map((nome, id) => ({
            id,
            nome,
            marca: '',
            Modelo: '',
            NúmeroSérie: '',
            Descrição: '',
        })),
    );
    const [equipamentoSelecionado, setEquipamentoSelecionado] =
        useState<any>(null);
    const [modoEdicao, setModoEdicao] = useState(false);

    useEffect(() => {
        document.documentElement.classList.toggle('dark', darkMode);
    }, [darkMode]);

    const toggleSidebar = () => setSidebarCollapsed((prev) => !prev);

    const atualizarCampo = (campo: string, valor: string) => {
        setEquipamentoSelecionado((prev: any) => ({ ...prev, [campo]: valor }));
    };

    const salvarAlteracoes = () => {
        setEquipamentos((prev) =>
            prev.map((e) =>
                e.id === equipamentoSelecionado.id ? equipamentoSelecionado : e,
            ),
        );
        setModoEdicao(false);
    };

    const fecharModal = () => {
        setEquipamentoSelecionado(null);
        setModoEdicao(false);
    };

    return (
        <div className="flex flex-col min-h-screen bg-gray-100 dark:bg-gray-900 text-black dark:text-white transition-colors duration-300">
            <div className="flex flex-1 transition-all duration-300">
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
                        <NavItem icon={<Settings />} label="Configurações" />
                        <NavItem
                            icon={<LogOut />}
                            label="Sair"
                            onClick={() => router.push('/')}
                        />
                    </div>

                    <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-md">
                        <h1 className="text-2xl font-bold mb-6 text-center">
                            Equipamentos Cadastrados
                        </h1>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {equipamentos.map((equipamento) => (
                                <div
                                    key={equipamento.id}
                                    onClick={() =>
                                        setEquipamentoSelecionado({
                                            ...equipamento,
                                        })
                                    }
                                    className="rounded-2xl p-6 shadow-md bg-verde-t2m text-white cursor-pointer hover:scale-105 transition"
                                >
                                    <h2 className="text-xl font-bold">
                                        {equipamento.nome}
                                    </h2>
                                </div>
                            ))}
                        </div>
                    </div>
                </main>
            </div>

            {equipamentoSelecionado && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 w-full max-w-xl relative overflow-y-auto max-h-[90vh]">
                        <button
                            className="absolute top-4 right-4"
                            onClick={fecharModal}
                        >
                            <X />
                        </button>

                        <h2 className="text-2xl font-bold mb-4 text-center">
                            {equipamentoSelecionado.nome}
                        </h2>

                        <div className="space-y-3">
                            {[
                                'marca',
                                'modelo',
                                'numeroSerie',
                                'descricao',
                            ].map((campo) => (
                                <div key={campo}>
                                    <label className="block font-semibold mb-1 capitalize">
                                        {campo}:
                                    </label>
                                    <input
                                        type="text"
                                        value={equipamentoSelecionado[campo]}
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
                        </div>

                        <div className="flex justify-between mt-6">
                            {modoEdicao ? (
                                <button
                                    onClick={salvarAlteracoes}
                                    className="bg-verde-t2m text-white py-2 px-4 rounded-lg hover:brightness-110"
                                >
                                    <Check size={16} /> Salvar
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
