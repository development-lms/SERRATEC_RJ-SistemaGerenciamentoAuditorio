'use client';
import React, { useState, useEffect } from 'react';
import {
    Moon,
    Volume2,
    Languages,
    Menu,
    LayoutGrid,
    User,
    Settings,
    Building,
    ScreenShare,
    Box,
    LogOut,
} from 'lucide-react';

type NavItemProps = {
    icon: any;
    label: string;
};

const NavItem: React.FC<NavItemProps> = ({ icon, label }) => {
    return (
        <div className="flex flex-col items-center gap-4 cursor-pointer hover:text-teal-700">
            <div className="text-4xl">{icon}</div>
            <span className="text-sm font-medium">{label}</span>
        </div>
    );
};

export default function RegisteredCompanies() {
    const [fontSize, setFontSize] = useState(16);

    const empresas = [
        {
            id: 1,
            nomeEmpresa: 'Test to Market Ltda',
            cnpj: '00.000.0000/0001-00',
            telefone: '(XX) XXXX-XXXX',
            limiteHoras: 12,
            horasUtilizadas: '07/12',
            descricao:
                'A T2M é especializada em assegurar que seus clientes atendam aos requisitos de qualidade, confiabilidade, facilidade, usabilidade e prazo (time-to-market).',
            logoUrl: '/img/logot2m(2).png',
            corEmpresa: '#00c9a7',
        },
        // Adicione mais empresas se desejar
    ];

    const increaseFont = () => {
        setFontSize((prev) => (prev < 24 ? prev + 2 : prev));
    };

    const decreaseFont = () => {
        setFontSize((prev) => (prev > 12 ? prev - 2 : prev));
    };

    useEffect(() => {
        document.documentElement.style.fontSize = `${fontSize}px`;
    }, [fontSize]);

    return (
        <div className="flex flex-col min-h-screen">
            {/* Header */}
            <header className="flex items-center justify-start gap-4 bg-verde-t2m px-6 py-2">
                <button className="flex items-center gap-2 bg-white text-verde-t2m px-3 py-1 rounded-full hover:bg-teal-50 transition">
                    <span className="text-sm font-medium">Contraste</span>
                </button>

                <button className="text-white hover:scale-110 transition">
                    <Moon size={16} />
                </button>
                <button className="text-white hover:scale-110 transition">
                    <Volume2 size={16} />
                </button>
                <button className="text-white hover:scale-110 transition">
                    <Languages size={16} />
                </button>

                {/* Controle de Fonte */}
                <div className="flex items-center gap-2 ml-6">
                    <button
                        onClick={decreaseFont}
                        className="text-white hover:scale-110 transition"
                        aria-label="Diminuir fonte"
                    >
                        <span className="text-sm">A</span>
                    </button>

                    <div className="w-16 h-px bg-white relative">
                        <div className="absolute left-1/2 -translate-x-1/2 w-1 h-4 bg-white rounded-full" />
                    </div>

                    <button
                        onClick={increaseFont}
                        className="text-white hover:scale-110 transition"
                        aria-label="Aumentar fonte"
                    >
                        <span className="text-lg font-bold">A</span>
                    </button>
                </div>
            </header>

            {/* Layout principal */}
            <div className="flex flex-1">
                {/* Sidebar */}
                <aside className="bg-verde-t2m w-64 p-6 flex flex-col items-center relative">
                    <button className="absolute top-4 right-4 hover:scale-110 transition">
                        <Menu size={28} />
                    </button>

                    <div className="flex items-center mb-8">
                        <img
                            src="/img/logot2m(2).png"
                            alt="T2M logo"
                            className="h-28 mr-2"
                        />
                    </div>

                    <h2 className="text-xl font-bold mb-2 text-black">
                        Olá, administrador!
                    </h2>
                    <p className="mb-4 text-black">
                        Seja bem-vindo ao ambiente virtual da T2M!
                    </p>
                    <p className="text-black">
                        Saiba mais sobre nossas ferramentas e confira as
                        novidades da página inicial.
                    </p>
                </aside>

                {/* Conteúdo principal */}
                <main className="flex-1 bg-gray-200 p-8">
                    {/* Navbar */}
                    <div className="flex justify-between items-center gap-5 mb-8">
                        <NavItem icon={<LayoutGrid />} label="Entrar" />
                        <NavItem icon={<User />} label="Perfil" />
                        <NavItem icon={<Settings />} label="Sistema" />
                        <NavItem icon={<Building />} label="Auditórios" />
                        <NavItem
                            icon={<ScreenShare />}
                            label="Salas de reunião"
                        />
                        <NavItem icon={<Box />} label="Coworking" />
                        <NavItem icon={<LogOut />} label="Sair" />
                    </div>

                    {/* Lista de empresas cadastradas */}
                    <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-5xl mx-auto">
                        <h1 className="text-2xl font-semibold mb-6 text-center">
                            Empresas cadastradas: {empresas.length}
                        </h1>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {empresas.map((empresa) => (
                                <div
                                    key={empresa.id}
                                    className="rounded-xl border-2 p-6"
                                    style={{ borderColor: empresa.corEmpresa }}
                                >
                                    <div className="flex justify-center mb-4">
                                        <img
                                            src={empresa.logoUrl}
                                            alt={empresa.nomeEmpresa}
                                            className="h-16 object-contain"
                                        />
                                    </div>
                                    <h2 className="text-lg font-bold mb-2">
                                        {empresa.nomeEmpresa}
                                    </h2>
                                    <p>CNPJ: {empresa.cnpj}</p>
                                    <p>Telefone: {empresa.telefone}</p>
                                    <p>
                                        Limite mensal de horas:{' '}
                                        {empresa.limiteHoras} horas
                                    </p>
                                    <p>
                                        Horas utilizadas:{' '}
                                        {empresa.horasUtilizadas}
                                    </p>
                                    <p className="mt-2">
                                        <span className="font-medium">
                                            Descrição da empresa:
                                        </span>{' '}
                                        {empresa.descricao}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}
