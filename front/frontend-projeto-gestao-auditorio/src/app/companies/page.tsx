'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Menu,
  LayoutGrid,
  User,
  Settings,
  Box,
  LogOut,
  Pencil,
  Trash2,
  Plus,
  Minus,
  X,
} from 'lucide-react';

// Tipagens

type Empresa = {
  id: number;
  nome: string;
  cnpj: string;
  email: string;
  telefone: string;
  endereco: string;
  logo: string;
  limiteHoras: number;
  horasUtilizadas: number;
  gestores: string[];
  colaboradores: string[];
};

type NavItemProps = {
  icon: React.ReactNode;
  label: string;
  onClick?: () => void;
};

const NavItem: React.FC<NavItemProps> = ({ icon, label, onClick }) => (
  <div onClick={onClick} className="flex flex-col items-center gap-1 cursor-pointer group">
    <div className="text-black dark:text-white group-hover:text-verde-t2m transition-colors">
      {icon}
    </div>
    <span className="text-sm font-medium text-black dark:text-white group-hover:text-verde-t2m transition-colors">
      {label}
    </span>
  </div>
);

export default function EmpresasPage() {
  const router = useRouter();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [modoVisualizacao, setModoVisualizacao] = useState<'cadastrar' | 'cadastradas'>('cadastradas');
  const [empresas, setEmpresas] = useState<Empresa[]>([]);
  const [empresaSelecionada, setEmpresaSelecionada] = useState<Empresa | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);

    // Mock de empresas cadastradas
    setEmpresas([
      {
        id: 1,
        nome: 'Test To Market LTDA',
        cnpj: '00.000.000/0001-00',
        email: 'contato@t2m.com',
        telefone: '(21) 90000-0000',
        endereco: 'Rua das Empresas, 100 - RJ',
        logo: '/img/logoT2M.png',
        limiteHoras: 12,
        horasUtilizadas: 8,
        gestores: ['Ana Silva', 'Carlos Souza'],
        colaboradores: ['Bruno Lima', 'Fernanda Costa'],
      },
    ]);
  }, [darkMode]);

  const toggleSidebar = () => setSidebarCollapsed((prev) => !prev);

  const abrirModal = (empresa: Empresa) => setEmpresaSelecionada(empresa);
  const fecharModal = () => setEmpresaSelecionada(null);

  return (
    <div className="flex flex-col min-h-screen bg-gray-100 dark:bg-gray-900 text-black dark:text-white transition-colors duration-300">
      <div className="flex flex-1 transition-all duration-300">
        {/* Sidebar */}
        <aside className={`bg-verde-t2m dark:bg-gray-800 ${sidebarCollapsed ? 'w-16' : 'w-64'} p-6 flex flex-col items-center relative transition-all`}>
          <button onClick={toggleSidebar} className="absolute top-4 right-4 hover:scale-110 transition">
            <Menu size={28} />
          </button>
          {!sidebarCollapsed && (
            <>
              <img src={darkMode ? '/img/logot2m(dark).png' : '/img/logot2m(2).png'} alt="Logo" className="h-28 mb-6" />
              <h2 className="text-xl font-bold mb-2">Olá, administrador!</h2>
              <p className="mb-4">Bem-vindo ao ambiente virtual da T2M!</p>
            </>
          )}
        </aside>

        {/* Conteúdo Principal */}
        <main className="flex-1 bg-gray-200 dark:bg-gray-900 p-8">
          <div className="flex justify-between items-center gap-5 mb-6">
            <NavItem icon={<LayoutGrid />} label="Início" onClick={() => router.push('/admin-dashboard')} />
            <NavItem icon={<User />} label="Perfil" />
            <NavItem icon={<Box />} label="Nossos espaços" onClick={() => router.push('/our-spaces')} />
            <NavItem icon={<Settings />} label="Sistema" />
            <NavItem icon={<LogOut />} label="Sair" onClick={() => router.push('/')} />
          </div>

          <h1 className="text-2xl font-bold mb-6 text-center">Empresas</h1>

          <div className="flex justify-center gap-4 mb-6">
            <button
              className={`py-2 px-4 rounded-lg ${modoVisualizacao === 'cadastradas' ? 'bg-verde-t2m text-white' : 'bg-gray-300'}`}
              onClick={() => setModoVisualizacao('cadastradas')}
            >
              Empresas Cadastradas
            </button>
            <button
              className={`py-2 px-4 rounded-lg ${modoVisualizacao === 'cadastrar' ? 'bg-verde-t2m text-white' : 'bg-gray-300'}`}
              onClick={() => setModoVisualizacao('cadastrar')}
            >
              Cadastrar Empresas
            </button>
          </div>

          {modoVisualizacao === 'cadastradas' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {empresas.map((empresa) => (
                <div key={empresa.id} onClick={() => abrirModal(empresa)} className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md cursor-pointer hover:scale-105 transition">
                  <div className="flex items-center gap-4 mb-4">
                    <img src={empresa.logo} alt="Logo" className="h-16 w-16 rounded-full bg-white p-1" />
                    <div>
                      <h2 className="text-xl font-bold">{empresa.nome}</h2>
                      <p className="text-sm">{empresa.cnpj}</p>
                    </div>
                  </div>
                  <p><strong>Email:</strong> {empresa.email}</p>
                  <p><strong>Telefone:</strong> {empresa.telefone}</p>
                  <p><strong>Endereço:</strong> {empresa.endereco}</p>
                </div>
              ))}
            </div>
          ) : (
            <form className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-md max-w-2xl mx-auto space-y-4">
              <label className="block font-medium">Nome da empresa:
                <input type="text" placeholder="Digite o nome da empresa" className="w-full p-2 border rounded-lg mt-1 dark:bg-gray-900 dark:text-white" />
              </label>
              <label className="block font-medium">CNPJ:
                <input type="text" placeholder="00.000.000/0001-00" className="w-full p-2 border rounded-lg mt-1 dark:bg-gray-900 dark:text-white" />
              </label>
              <label className="block font-medium">E-mail corporativo:
                <input type="email" placeholder="empresa@exemplo.com" className="w-full p-2 border rounded-lg mt-1 dark:bg-gray-900 dark:text-white" />
              </label>
              <label className="block font-medium">Telefone:
                <input type="text" placeholder="(00) 00000-0000" className="w-full p-2 border rounded-lg mt-1 dark:bg-gray-900 dark:text-white" />
              </label>
              <label className="block font-medium">Endereço:
                <input type="text" placeholder="Rua Exemplo, 123" className="w-full p-2 border rounded-lg mt-1 dark:bg-gray-900 dark:text-white" />
              </label>
              <label className="block font-medium">Logo da empresa (.jpg):
                <input type="file" accept="image/jpeg" className="w-full p-2 border rounded-lg mt-1 dark:bg-gray-900 dark:text-white" />
              </label>
              <button type="submit" className="w-full mt-4 bg-verde-t2m text-white py-2 px-4 rounded-lg hover:brightness-110">
                Cadastrar Empresa
              </button>
            </form>
          )}
        </main>
      </div>

      {/* Modal Empresa */}
      {empresaSelecionada && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 w-full max-w-2xl relative">
            <button className="absolute top-4 right-4" onClick={fecharModal}><X /></button>
            <div className="flex flex-col items-center mb-4">
              <img src={empresaSelecionada.logo} alt="Logo" className="w-28 h-28 rounded-full bg-white p-2 shadow-md" />
            </div>
            <h2 className="text-2xl font-bold mb-4 text-center">{empresaSelecionada.nome}</h2>
            <p><strong>Email:</strong> {empresaSelecionada.email}</p>
            <p><strong>Telefone:</strong> {empresaSelecionada.telefone}</p>
            <p><strong>Endereço:</strong> {empresaSelecionada.endereco}</p>
            <p><strong>Limite de horas:</strong> {empresaSelecionada.limiteHoras}</p>
            <p><strong>Horas utilizadas:</strong> {empresaSelecionada.horasUtilizadas}</p>
            <p><strong>Gestores:</strong> {empresaSelecionada.gestores.join(', ')}</p>
            <p><strong>Colaboradores:</strong> {empresaSelecionada.colaboradores.join(', ')}</p>
          </div>
        </div>
      )}
    </div>
  );
}
