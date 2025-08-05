'use client';

import React, { useState, useEffect } from 'react';
import {
    CirclePlus,
    Moon,
    Languages,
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
    Trash2Icon,
    MailQuestionIcon,
} from 'lucide-react';
import Footer from '@/components/ui/footer';
import Link from 'next/link';
import Image from 'next/image';

const NavItem = ({ icon, label }: { icon: React.ReactNode; label: string }) => (
    <div className="flex flex-col items-center gap-1 cursor-pointer group">
        <div className="text-black dark:text-white group-hover:text-verde-t2m transition-colors">
            {icon}
        </div>
        <span className="text-sm font-medium text-black dark:text-white group-hover:text-verde-t2m transition-colors">
            {label}
        </span>
    </div>
);

const Card = ({ icon, label, href }: { icon: React.ReactNode; label: string; href: string }) => (
    <Link href={href} className="bg-white dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-lg p-6 flex flex-col items-center justify-center cursor-pointer group transition hover:-translate-y-1">
        <div className="text-5xl text-black dark:text-white group-hover:text-verde-t2m transition-colors mb-4">
            {icon}
        </div>
        <div className="text-xl text-center text-black dark:text-white group-hover:text-verde-t2m transition-colors">
            {label}
        </div>
    </Link>
);

export default function AdminDashboard() {
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [darkMode, setDarkMode] = useState(false);

    useEffect(() => {
        document.documentElement.classList.toggle('dark', darkMode);
    }, [darkMode]);

    const toggleSidebar = () => setSidebarCollapsed((prev) => !prev);
    const toggleDarkMode = () => setDarkMode((prev) => !prev);

    return (
        <div className="flex flex-col min-h-screen bg-gray-100 dark:bg-gray-900 text-black dark:text-white transition-colors duration-300">
            {/* Layout principal */}
            <div className="flex flex-1 transition-all duration-300">
                {/* Sidebar */}
                {/*<aside*/}
                {/*    className={`bg-verde-t2m dark:bg-gray-800 ${sidebarCollapsed ? 'w-16' : 'w-64'} p-6 flex flex-col items-center relative transition-all duration-300 ease-in-out`}*/}
                {/*>*/}
                {/*    <button onClick={toggleSidebar} className="absolute top-4 right-4 hover:scale-110 transition">*/}
                {/*        <Menu size={28} />*/}
                {/*    </button>*/}

                {/*    <div className="flex items-center mb-8 transition-opacity duration-300">*/}
                {/*        {!sidebarCollapsed && (*/}
                {/*            <img*/}
                {/*                src={darkMode ? '/img/logot2m(dark).png' : '/img/logot2m(2).png'}*/}
                {/*                alt="T2M logo"*/}
                {/*                className="h-28 mr-2"*/}
                {/*            />*/}
                {/*        )}*/}
                {/*    </div>*/}

                {/*    {!sidebarCollapsed && (*/}
                {/*        <>*/}
                {/*            <p className="mb-4">Seja bem-vindo ao ambiente virtual da T2M!</p>*/}
                {/*            <p>Saiba mais sobre nossas ferramentas e confira as novidades da página inicial.</p>*/}
                {/*        </>*/}
                {/*    )}*/}
                {/*</aside>*/}

                {/* Conteúdo principal */}
                <main className="flex-1 bg-gray-200 dark:bg-gray-900 p-8 transition-all duration-300">
                    {/* Navbar */}
                    <div className="flex justify-between items-center gap-5 mb-8">
                        <NavItem
                            icon={<LayoutGrid size={24} strokeWidth={1.5} />}
                            label="Entrar"
                        />
                        <NavItem
                            icon={<User size={24} strokeWidth={1.5} />}
                            label="Perfil"
                        />
                        <NavItem
                            icon={<Box size={24} strokeWidth={1.5} />}
                            label="Nossos espaços"
                        />
                        <NavItem
                            icon={<Settings size={24} strokeWidth={1.5} />}
                            label="Sistema"
                        />
                        <NavItem
                            icon={<LogOut size={24} strokeWidth={1.5} />}
                            label="Sair"
                        />
                    </div>

                    {/* Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                        <Card
                            href="#"
                            icon={
                                <UserPlus className="w-10 h-10 text-black dark:text-white group-hover:text-verde-t2m transition-colors" />
                            }
                            label="Vincular colaborador"
                        />
                        <Card
                            href="#"
                            icon={
                                <Trash2Icon className="w-10 h-10 text-black dark:text-white group-hover:text-verde-t2m transition-colors" />
                            }
                            label="Excluir colaborador"
                        />
                        <Card
                            href="/manager-dashboard/requests"
                            icon={
                                <MailQuestionIcon className="w-10 h-10 text-black dark:text-white group-hover:text-verde-t2m transition-colors" />
                            }
                            label="Solicitações pendentes"
                        />
                    </div>
                </main>
            </div>
            <footer className="bg-slate-900 text-white">
                <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
                    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                        <div className="space-y-4 text-center md:text-left">
                            <Link
                                href="/"
                                className="flex items-center justify-center md:justify-start gap-2"
                            >
                                <Image
                                    src="/assets/logo.svg"
                                    alt="Logo"
                                    width={120}
                                    height={40}
                                    className="h-10 w-auto"
                                />
                            </Link>
                            <p className="text-sm text-slate-300">
                                Fornecendo soluções premium de workspace desde
                                2002.
                            </p>
                            <div className="flex justify-center md:justify-start space-x-4">
                                {[
                                    'twitter',
                                    'linkedin',
                                    'facebook',
                                    'instagram',
                                ].map((social) => (
                                    <Link
                                        key={social}
                                        href={`https://www.${social}.com`}
                                        className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-800 text-slate-400 hover:bg-teal-500 hover:text-white transition-colors"
                                    >
                                        <span className="sr-only">
                                            {social}
                                        </span>
                                    </Link>
                                ))}
                            </div>
                        </div>

                        <div className="text-center md:text-left">
                            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300">
                                Produto
                            </h3>
                            <ul className="mt-4 space-y-3">
                                {[
                                    'Espaços',
                                    'Opções de Reserva',
                                    'Recursos',
                                    'Empresas',
                                    'Depoimentos',
                                ].map((item) => (
                                    <li key={item}>
                                        <Link
                                            href="#"
                                            className="text-sm text-slate-400 hover:text-white transition-colors"
                                        >
                                            {item}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="text-center md:text-left">
                            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300">
                                Empresa
                            </h3>
                            <ul className="mt-4 space-y-3">
                                {[
                                    'Sobre nós',
                                    'Carreiras',
                                    'Blog',
                                    'Notícias',
                                    'Contato',
                                ].map((item) => (
                                    <li key={item}>
                                        <Link
                                            href="#"
                                            className="text-sm text-slate-400 hover:text-white transition-colors"
                                        >
                                            {item}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="text-center md:text-left">
                            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300">
                                Legal
                            </h3>
                            <ul className="mt-4 space-y-3">
                                {[
                                    'Termos de Uso',
                                    'Privacidade',
                                    'Cookies',
                                    'Licenças',
                                    'Configurações',
                                ].map((item) => (
                                    <li key={item}>
                                        <Link
                                            href="#"
                                            className="text-sm text-slate-400 hover:text-white transition-colors"
                                        >
                                            {item}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <div className="mt-12 border-t border-slate-700 pt-8 text-center">
                        <p className="text-sm text-slate-400">
                            © 2025 Company. Todos os direitos reservados.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
