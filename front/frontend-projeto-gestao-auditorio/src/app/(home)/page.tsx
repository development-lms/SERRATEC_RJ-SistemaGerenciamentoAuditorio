import Image from 'next/image';
import Link from 'next/link';
import {
    Building2,
    Users,
    MonitorSmartphone,
    MapPin,
    Headphones,
    Bell,
    User,
    Settings,
    ChevronRight,
    Calendar,
    Download,
} from 'lucide-react';

export default function Home() {
    return (
        <div className="flex min-h-screen flex-col bg-white">
            {/* Cabeçalho */}
            <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/80 backdrop-blur-md">
                <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-8">
                        <Link href="/" className="flex items-center gap-2">
                            <Image
                                src="/assets/logo.svg"
                                alt="Logo"
                                width={120}
                                height={40}
                                className="h-10 w-auto"
                            />
                        </Link>
                        <nav className="hidden md:flex items-center space-x-6">
                            <Link
                                href="/client-service"
                                className="text-sm font-medium text-gray-600 hover:text-teal-600 transition-colors"
                            >
                                Atendimento ao Cliente
                            </Link>
                            <Link
                                href="/register"
                                className="text-sm font-medium text-gray-600 hover:text-teal-600 transition-colors"
                            >
                                Cadastrar Colaborador
                            </Link>
                            <Link
                                href="/contact"
                                className="text-sm font-medium text-gray-600 hover:text-teal-600 transition-colors"
                            >
                                Contato
                            </Link>
                        </nav>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="hidden md:flex items-center gap-2">
                            <button className="rounded-full p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-colors">
                                <Bell size={20} />
                            </button>
                            <button className="rounded-full p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-colors">
                                <Settings size={20} />
                            </button>
                            <Link
                                href="/login"
                                className="flex items-center gap-2 rounded-md bg-teal-500 px-4 py-1.5 text-sm font-medium text-white hover:bg-teal-600 transition-colors"
                            >
                                <User size={16} />
                                Entrar
                            </Link>
                        </div>
                        <button className="flex md:hidden items-center justify-center rounded-md p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-colors">
                            <ChevronRight size={20} />
                        </button>
                    </div>
                </div>
            </header>

            <main className="flex-1">
                {/* Seção de Ícones de Recursos */}
                <section className="border-b py-6">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
                            {[
                                {
                                    icon: <Building2 className="h-6 w-6" />,
                                    label: 'Auditórios',
                                },
                                {
                                    icon: <Users className="h-6 w-6" />,
                                    label: 'Coworking',
                                },
                                {
                                    icon: (
                                        <MonitorSmartphone className="h-6 w-6" />
                                    ),
                                    label: 'Salas de Reunião',
                                },
                                {
                                    icon: <Users className="h-6 w-6" />,
                                    label: 'Associados',
                                },
                                {
                                    icon: <MapPin className="h-6 w-6" />,
                                    label: 'Localizações',
                                },
                                {
                                    icon: <Headphones className="h-6 w-6" />,
                                    label: 'Contato',
                                },
                            ].map((item, i) => (
                                <div
                                    key={i}
                                    className="group flex flex-col items-center gap-2 p-3 hover:cursor-pointer"
                                    data-tooltip-content={`Ver ${item.label}`}
                                >
                                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-gray-700 group-hover:bg-teal-50 group-hover:text-teal-600 transition-colors">
                                        {item.icon}
                                    </div>
                                    <span className="text-sm font-medium text-gray-700">
                                        {item.label}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Seção Hero */}
                <section className="relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-black/20 z-10"></div>
                    <Image
                        src="/office-imagem.svg"
                        alt="Ambiente de trabalho moderno"
                        width={1920}
                        height={600}
                        className="h-[500px] w-full object-cover"
                    />
                    <div className="absolute inset-0 z-20 flex items-center">
                        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                            <h1 className="max-w-3xl mx-auto text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
                                Soluções de workspace projetadas para o seu
                                sucesso
                            </h1>
                            <div className="mt-8">
                                <Link
                                    href="/get-started"
                                    className="inline-flex items-center gap-2 rounded-md bg-teal-500 px-6 py-3 text-base font-medium text-white shadow-lg hover:bg-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 transition-all duration-200 transform hover:-translate-y-1"
                                >
                                    Começar
                                    <ChevronRight size={16} />
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Cartões de Destaque */}
                <section className="py-16 bg-gray-50">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid gap-8 md:grid-cols-3">
                            {[
                                {
                                    icon: <Headphones className="h-8 w-8" />,
                                    title: 'Converse Conosco',
                                    description:
                                        'Conecte-se com nossos especialistas a qualquer momento para assistência personalizada.',
                                },
                                {
                                    icon: (
                                        <MonitorSmartphone className="h-8 w-8" />
                                    ),
                                    title: 'Nossas Soluções',
                                    description:
                                        'Explore todos os nossos produtos e serviços projetados para aprimorar sua experiência de trabalho.',
                                },
                                {
                                    icon: <Calendar className="h-8 w-8" />,
                                    title: 'Reserve um Espaço',
                                    description:
                                        'Reserve auditórios, salas de reunião e espaços diários com facilidade.',
                                },
                            ].map((card, i) => (
                                <div
                                    key={i}
                                    className="group relative overflow-hidden rounded-lg bg-white p-6 shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
                                >
                                    <div className="absolute top-0 left-0 h-1 w-full bg-teal-500 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
                                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-teal-50 text-teal-600 mx-auto">
                                        {card.icon}
                                    </div>
                                    <h3 className="mb-2 text-xl font-semibold text-center text-gray-800">
                                        {card.title}
                                    </h3>
                                    <p className="text-gray-600 text-center">
                                        {card.description}
                                    </p>
                                    <div className="mt-4 text-center">
                                        <Link
                                            href={`/${card.title.toLowerCase().replace(/\s+/g, '-')}`}
                                            className="inline-flex items-center text-sm font-medium text-teal-600 hover:text-teal-700"
                                        >
                                            Saiba mais{' '}
                                            <ChevronRight
                                                size={16}
                                                className="ml-1"
                                            />
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Cartões de Conteúdo */}
                <section className="py-16">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <h2 className="mb-12 text-center text-3xl font-bold tracking-tight text-gray-800">
                            Workspaces projetados para suas necessidades
                        </h2>
                        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                            {[
                                {
                                    icon: (
                                        <Building2 className="h-6 w-6 text-white" />
                                    ),
                                    title: 'Configure seu Espaço',
                                    description:
                                        'Personalize sua experiência com opções customizáveis para tornar seu ambiente único.',
                                },
                                {
                                    icon: (
                                        <Users className="h-6 w-6 text-white" />
                                    ),
                                    title: 'Torne-se um Associado',
                                    description:
                                        'Tenha acesso ilimitado a todos os nossos espaços e benefícios exclusivos.',
                                },
                                {
                                    icon: (
                                        <Download className="h-6 w-6 text-white" />
                                    ),
                                    title: 'Descubra nosso App',
                                    description:
                                        'Baixe nosso aplicativo e aproveite vantagens exclusivas na palma da sua mão.',
                                },
                            ].map((card, i) => (
                                <div
                                    key={i}
                                    className="group overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm hover:shadow-md transition-all duration-300"
                                >
                                    <div className="flex items-center justify-center gap-4 border-b border-gray-100 bg-teal-500 p-4 text-white">
                                        <div className="rounded-full bg-white/20 p-2">
                                            {card.icon}
                                        </div>
                                        <h3 className="text-lg font-medium">
                                            {card.title}
                                        </h3>
                                    </div>
                                    <div className="p-6">
                                        <p className="text-gray-600 text-center">
                                            {card.description}
                                        </p>
                                        <div className="mt-4 text-center">
                                            <Link
                                                href={`/${card.title.toLowerCase().replace(/\s+/g, '-')}`}
                                                className="inline-flex items-center rounded-md bg-gray-100 px-4 py-2 text-sm font-medium text-gray-800 hover:bg-gray-200 transition-colors"
                                            >
                                                Saiba mais{' '}
                                                <ChevronRight
                                                    size={16}
                                                    className="ml-1"
                                                />
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Seção "Precisa de ajuda?" */}
                <section className="py-16 sm:py-24">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="overflow-hidden rounded-2xl bg-gradient-to-r from-teal-900 to-teal-800 shadow-xl">
                            <div className="px-6 py-16 sm:px-12 sm:py-20 lg:flex lg:items-center lg:justify-between lg:px-16">
                                <div>
                                    <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                                        Precisa de ajuda?
                                    </h2>
                                    <p className="mt-4 max-w-xl text-lg text-teal-200">
                                        Encontre respostas ou fale diretamente
                                        com nosso suporte.
                                    </p>
                                </div>
                                <div className="mt-8 lg:mt-0 lg:flex-shrink-0">
                                    <div className="flex flex-col sm:flex-row gap-4">
                                        <Link
                                            href="/faq"
                                            className="rounded-md bg-white px-5 py-6 text-base font-medium text-teal-900 hover:bg-gray-100 transition-colors"
                                        >
                                            Ver FAQ
                                        </Link>
                                        <Link
                                            href="/support"
                                            className="rounded-md border-white/20 bg-transparent px-5 py-6 text-base font-medium text-white hover:bg-white/10 transition-colors"
                                        >
                                            Enviar uma mensagem
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Seção "O que nossos usuários dizem" */}
                <section className="bg-gray-50 py-16 sm:py-24">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="mx-auto max-w-2xl text-center">
                            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                                O que nossos usuários dizem
                            </h2>
                            <p className="mt-4 text-lg text-gray-600">
                                Empresas de diversos setores transformaram sua
                                forma de trabalhar com nossas soluções.
                            </p>
                        </div>

                        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                            {[1, 2, 3].map((i) => (
                                <div
                                    key={i}
                                    className="overflow-hidden rounded-lg bg-white shadow-lg shadow-gray-200/50"
                                >
                                    <div className="px-6 py-8">
                                        <div className="flex items-center gap-4 mb-4">
                                            <div className="h-10 w-10 rounded-full bg-gray-200"></div>
                                            <div>
                                                <p className="font-medium text-gray-900">
                                                    Nome do Usuário
                                                </p>
                                                <p className="text-sm text-gray-500">
                                                    Cargo, Empresa
                                                </p>
                                            </div>
                                        </div>
                                        <p className="text-gray-600">
                                            "Os espaços de trabalho flexíveis e
                                            a infraestrutura de alta qualidade
                                            permitiram que nossa equipe
                                            colaborasse de forma mais eficiente,
                                            resultando em um aumento
                                            significativo de produtividade."
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </main>

            {/* Rodapé */}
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
