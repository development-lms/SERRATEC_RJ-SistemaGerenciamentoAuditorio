'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PhoneCall, User, Search, ChevronRight } from 'lucide-react';

interface HeaderProps {
    logoUrl: string;
}

export default function Header({ logoUrl }: HeaderProps) {
    return (
        <header className="w-full border-b py-3 px-4 md:px-6">
            <div className="container mx-auto flex items-center flex w-full justify-between">
                <div className="flex-shrink-0 mr-4">
                    <Link href="/">
                        <Image
                            src={logoUrl || '/placeholder.svg'}
                            alt="Logo da empresa"
                            width={100}
                            height={40}
                            className="h-auto"
                        />
                    </Link>
                </div>

                <div className="hidden md:flex items-center gap-4 lg:gap-6">
                    <Button variant="white">
                        <User size={18} />
                        <span>Atendimento ao cliente</span>
                    </Button>

                    <Button
                        variant="t2m"
                        className="flex items-center text-base border bg-verde-t2m text-white"
                    >
                        <PhoneCall size={18} className="text-teal-500" />
                        <span>+55 24 XXXXX-XXXX</span>
                    </Button>

                    <Button variant="t2m" className="bg-verde-t2m text-white">
                        <span>Fale conosco</span>
                        <ChevronRight size={16} />
                    </Button>

                    <Link href={'/login'}>
                        <Button
                            variant="white"
                            className="flex items-center gap-2"
                        >
                            <User size={18} />
                            <span>Login</span>
                        </Button>
                    </Link>

                    <Button
                        variant="white"
                        size="icon"
                        onClick={console.log('clicou no botão')}
                        aria-label="Pesquisar"
                    >
                        <Search size={20} />
                    </Button>
                </div>

                <div className="flex items-center gap-2 md:hidden">
                    <Button
                        variant="outline"
                        size="icon"
                        className="rounded-full"
                    >
                        <User size={18} />
                    </Button>
                    <Button variant="ghost" size="icon">
                        <Search size={20} />
                    </Button>
                </div>
            </div>
        </header>
    );
}
