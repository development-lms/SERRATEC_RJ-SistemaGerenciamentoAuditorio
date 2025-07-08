'use client';

import Image from 'next/image';
import { RegistrationForm } from '@/components/ui/registartion-form';

export default function RegisterPage() {
    return (
        <div className="bg-muted flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
            <div className="flex w-full max-w-md flex-col gap-6">
                <a
                    href="#"
                    className="flex items-center gap-2 self-center font-medium text-verde-t2m"
                >
                    <Image
                        src="/assets/logo.svg"
                        alt="T2M logo"
                        width={100}
                        height={100}
                        className="h-auto"
                    />
                </a>
                <RegistrationForm />
            </div>
        </div>
    );
}
