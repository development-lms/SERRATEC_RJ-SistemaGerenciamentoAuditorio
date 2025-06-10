'use client';
import React, { useState, useEffect } from 'react';
import {
    CirclePlus,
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
            <div className="text-4x1">{icon}</div>
            <span className="text-sm font-medium">{label}</span>
        </div>
    );
};

export default function RegisterCompany() {
    const [fontSize, setFontSize] = useState(16);
    const [formData, setFormData] = useState({
        nomeEmpresa: '',
        cnpj: '',
        email: '',
        telefone: '',
        endereco: '',
        limiteHoras: '',
        corEmpresa: '#000000',
        logo: null as File | null,
    });

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            setFormData((prev) => ({
                ...prev,
                logo: e.target.files![0],
            }));
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log(formData);
        alert(
            `Cadastro da empresa ${formData.nomeEmpresa} realizado com sucesso!`,
        );
        setFormData({
            nomeEmpresa: '',
            cnpj: '',
            email: '',
            telefone: '',
            endereco: '',
            limiteHoras: '',
            corEmpresa: '#000000',
            logo: null,
        });
    };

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
                    <CirclePlus size={16} />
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

                    {/* Formulário de cadastro de empresa */}
                    <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-4xl mx-auto">
                        <h1 className="text-2xl font-semibold mb-6 text-center">
                            Cadastro de Empresa
                        </h1>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            {[
                                {
                                    label: 'Nome da Empresa',
                                    name: 'nomeEmpresa',
                                    type: 'text',
                                    placeholder: 'Digite o nome da empresa',
                                },
                                {
                                    label: 'CNPJ',
                                    name: 'cnpj',
                                    type: 'text',
                                    placeholder: 'Digite o CNPJ',
                                },
                                {
                                    label: 'E-mail Corporativo',
                                    name: 'email',
                                    type: 'email',
                                    placeholder: 'Digite o e-mail corporativo',
                                },
                                {
                                    label: 'Telefone',
                                    name: 'telefone',
                                    type: 'text',
                                    placeholder: 'Digite o telefone',
                                },
                                {
                                    label: 'Endereço',
                                    name: 'endereco',
                                    type: 'text',
                                    placeholder: 'Digite o endereço completo',
                                },
                            ].map((field) => (
                                <div key={field.name}>
                                    <label className="block mb-1 font-medium">
                                        {field.label}
                                    </label>
                                    <input
                                        type={field.type}
                                        name={field.name}
                                        value={(formData as any)[field.name]}
                                        onChange={handleChange}
                                        required
                                        placeholder={field.placeholder}
                                        className="w-full border border-gray-300 rounded-md px-3 py-2"
                                    />
                                </div>
                            ))}

                            {/* Limite de horas */}
                            <div>
                                <label className="block mb-1 font-medium">
                                    Limite mensal de horas
                                </label>
                                <input
                                    type="number"
                                    name="limiteHoras"
                                    value={formData.limiteHoras}
                                    onChange={handleChange}
                                    required
                                    placeholder="Ex.: 100"
                                    min="0"
                                    className="w-full border border-gray-300 rounded-md px-3 py-2"
                                />
                            </div>

                            {/* Cor da empresa */}
                            <div>
                                <label className="block mb-1 font-medium">
                                    Cor da empresa
                                </label>
                                <input
                                    type="color"
                                    name="corEmpresa"
                                    value={formData.corEmpresa}
                                    onChange={handleChange}
                                    className="w-16 h-10 p-0 border-2 border-gray-300 rounded-md"
                                />
                            </div>

                            {/* Upload de logo */}
                            <div>
                                <label className="block mb-1 font-medium">
                                    Logo da Empresa
                                </label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleFileChange}
                                    className="w-full"
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-teal-600 text-white py-2 rounded-md hover:bg-teal-700 transition"
                            >
                                Cadastrar Empresa
                            </button>
                        </form>
                    </div>
                </main>
            </div>
        </div>
    );
}
