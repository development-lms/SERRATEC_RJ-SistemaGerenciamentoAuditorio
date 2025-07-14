'use client';

import { GalleryVerticalEnd } from 'lucide-react';
import Image from 'next/image';

import { LoginForm } from '@/components/ui/login-form';

export default function LoginPage() {
    return (
        <div className="bg-muted flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
            <div className="flex w-full max-w-sm flex-col gap-6">
                <a
                    href="#"
                    className="flex items-center gap-2 self-center font-medium text-verde-t2m"
                >
                    {/* <div className="bg-primary text-primary-foreground flex size-6 items-center justify-center rounded-md">
                        <GalleryVerticalEnd className="size-4" />
                    </div> */}
                    <Image
                        src="/assets/logo.svg"
                        alt="Logo da empresa"
                        width={100}
                        height={40}
                        className="h-auto"
                    />
                    {/* Gestão de Auditórios */}
                </a>
                <LoginForm />
            </div>
        </div>
    );
}
