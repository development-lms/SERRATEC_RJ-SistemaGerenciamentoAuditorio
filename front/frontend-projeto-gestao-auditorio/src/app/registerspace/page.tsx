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

type SpaceType = 'Sala de reunião' | 'Coworking' | 'Auditório';

type FormData = {
    nome: string;
    capacidade: number;
    localizacao: string;
    equipamentos: string;
    servicos: string;
    divisoes: string;
    horarioFuncionamento: string;
    fotos: string;
    disponibilidade: string;
};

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

export default function RegisterSpace() {
    const [tipoEspaco, setTipoEspaco] = useState<SpaceType | ''>('');
    const [formData, setFormData] = useState<FormData>({
        nome: '',
        capacidade: 0,
        localizacao: '',
        equipamentos: '',
        servicos: '',
        divisoes: '',
        horarioFuncionamento: '',
        fotos: '',
        disponibilidade: '',
    });

    const [fontSize, setFontSize] = useState(16);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: name === 'capacidade' ? Number(value) : value,
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log({
            tipoEspaco,
            ...formData,
        });
        alert(`Cadastro de ${tipoEspaco} realizado com sucesso!`);
        setTipoEspaco('');
        setFormData({
            nome: '',
            capacidade: 0,
            localizacao: '',
            equipamentos: '',
            servicos: '',
            divisoes: '',
            horarioFuncionamento: '',
            fotos: '',
            disponibilidade: '',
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

                    {/* Formulário de cadastro de espaços */}
                    <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-4xl mx-auto">
                        <h1 className="text-2xl font-semibold mb-6 text-center">
                            Cadastro de Espaço
                        </h1>

                        {/* Seletor de tipo */}
                        <div className="mb-6">
                            <label className="block mb-2 font-medium">
                                Selecione o tipo de espaço:
                            </label>
                            <select
                                value={tipoEspaco}
                                onChange={(e) =>
                                    setTipoEspaco(e.target.value as SpaceType)
                                }
                                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-teal-600"
                                required
                            >
                                <option value="">Selecione</option>
                                <option value="Sala de reunião">
                                    Sala de reunião
                                </option>
                                <option value="Coworking">Coworking</option>
                                <option value="Auditório">Auditório</option>
                            </select>
                        </div>

                        {tipoEspaco && (
                            <form onSubmit={handleSubmit} className="space-y-4">
                                {/* Campos do formulário */}
                                {[
                                    {
                                        label: 'Nome da sala',
                                        name: 'nome',
                                        type: 'text',
                                        placeholder: 'Digite o nome',
                                    },
                                    {
                                        label: 'Capacidade',
                                        name: 'capacidade',
                                        type: 'number',
                                        placeholder: 'Digite a capacidade',
                                    },
                                    {
                                        label: 'Localização',
                                        name: 'localizacao',
                                        type: 'text',
                                        placeholder: 'Digite a localização',
                                    },
                                    {
                                        label: 'Horário de funcionamento',
                                        name: 'horarioFuncionamento',
                                        type: 'text',
                                        placeholder:
                                            'Ex.: Segunda a sexta, das 8h às 18h',
                                    },
                                    {
                                        label: 'Fotos (URL das imagens)',
                                        name: 'fotos',
                                        type: 'text',
                                        placeholder: 'Cole o link da imagem',
                                    },
                                    {
                                        label: 'Disponibilidade para reserva',
                                        name: 'disponibilidade',
                                        type: 'text',
                                        placeholder:
                                            'Ex.: Seg-Sex das 8h às 18h, ou sob consulta',
                                    },
                                ].map((field) => (
                                    <div key={field.name}>
                                        <label className="block mb-1 font-medium">
                                            {field.label}
                                        </label>
                                        <input
                                            type={field.type}
                                            name={field.name}
                                            value={
                                                (formData as any)[field.name]
                                            }
                                            onChange={handleChange}
                                            required
                                            placeholder={field.placeholder}
                                            className="w-full border border-gray-300 rounded-md px-3 py-2"
                                        />
                                    </div>
                                ))}

                                {[
                                    {
                                        label: 'Equipamentos',
                                        name: 'equipamentos',
                                        placeholder:
                                            'Ex.: Projetor, TV, Quadro branco, Wi-Fi...',
                                    },
                                    {
                                        label: 'Serviços disponíveis',
                                        name: 'servicos',
                                        placeholder:
                                            'Ex.: Coffee break, recepção, segurança...',
                                    },
                                    {
                                        label: 'Divisões do espaço',
                                        name: 'divisoes',
                                        placeholder:
                                            'Ex.: Sala principal, sala de apoio, copa...',
                                    },
                                ].map((field) => (
                                    <div key={field.name}>
                                        <label className="block mb-1 font-medium">
                                            {field.label}
                                        </label>
                                        <textarea
                                            name={field.name}
                                            value={
                                                (formData as any)[field.name]
                                            }
                                            onChange={handleChange}
                                            required
                                            placeholder={field.placeholder}
                                            className="w-full border border-gray-300 rounded-md px-3 py-2"
                                        />
                                    </div>
                                ))}

                                <button
                                    type="submit"
                                    className="w-full bg-teal-600 text-white py-2 rounded-md hover:bg-teal-700 transition"
                                >
                                    Cadastrar {tipoEspaco}
                                </button>
                            </form>
                        )}
                    </div>
                </main>
            </div>
        </div>
    );
}
