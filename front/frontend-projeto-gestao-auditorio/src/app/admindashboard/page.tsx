"use client";

import React, { useState, useEffect } from "react";
import { CirclePlus, Moon, Volume2, Languages, Menu, LayoutGrid, User, Settings, Building, ScreenShare, Box, LogOut, Building2, UserPlus, FileText, LayoutPanelLeft, FolderPlus, MapPlus } from 'lucide-react';
import AccessibilityButton from "@/components/ui/acessibilitybuttom";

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

type CardProps = {
  icon: any;
  label: string;
};

const Card: React.FC<CardProps> = ({ icon, label }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-lg p-6 flex flex-col items-center justify-center cursor-pointer group transition">
      <div className="text-5xl mb-4">{icon}</div>
      <div className="text-xl text-black group-hover:text-verde-t2m transition-colors">{label}</div>
    </div>
  );
};

export default function AdminDashboard() {
  const [fontSize, setFontSize] = useState(16);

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
            <span className="text-sm">A-</span>
          </button>

          <div className="w-16 h-px bg-white relative">
            <div className="absolute left-1/2 -translate-x-1/2 w-1 h-4 bg-white rounded-full" />
          </div>

          <button
            onClick={increaseFont}
            className="text-white hover:scale-110 transition"
            aria-label="Aumentar fonte"
          >
            <span className="text-lg font-bold">A+</span>
          </button>
        </div>
      </header>

      <AccessibilityButton />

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

          <h2 className="text-xl font-bold mb-2 text-black">Olá, administrador!</h2>
          <p className="mb-4 text-black">Seja bem-vindo ao ambiente virtual da T2M!</p>
          <p className="text-black">Saiba mais sobre nossas ferramentas e confira as novidades da página inicial.</p>
        </aside>

        {/* Conteúdo principal */}
        <main className="flex-1 bg-gray-200 p-8">

          {/* Navbar */}
          <div className="flex justify-between items-center gap-5 mb-8">
            <NavItem icon={<LayoutGrid />} label="Entrar" />
            <NavItem icon={<User />} label="Perfil" />
            <NavItem icon={<Settings />} label="Sistema" />
            <NavItem icon={<Building />} label="Auditórios" />
            <NavItem icon={<ScreenShare />} label="Salas de reunião" />
            <NavItem icon={<Box />} label="Coworking" />
            <NavItem icon={<LogOut />} label="Sair" />
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            <Card icon={<Building2 className="w-10 h-10 text-black group-hover:text-verde-t2m transition-colors" />} label="Empresas cadastradas" />
            <Card icon={<FolderPlus className="w-10 h-10 text-black group-hover:text-verde-t2m transition-colors" />} label="Cadastrar empresas" />
            <Card icon={<UserPlus className="w-10 h-10 text-black group-hover:text-verde-t2m transition-colors" />} label="Cadastrar gestor" />
            <Card icon={<MapPlus className="w-10 h-10 text-black group-hover:text-verde-t2m transition-colors" />} label="Cadastrar espaços" />
            <Card icon={<LayoutPanelLeft className="w-10 h-10 text-black group-hover:text-verde-t2m transition-colors" />} label="Espaços cadastrados" />
            <Card icon={<FileText className="w-10 h-10 text-black group-hover:text-verde-t2m transition-colors" />} label="Relatórios" />
          </div>
        </main>
      </div>
    </div>
  );
}
