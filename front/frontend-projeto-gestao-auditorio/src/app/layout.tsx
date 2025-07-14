import './globals.css';
import React from 'react';
import AccessibilityWidget from '@/components/ui/acessibilityWidget';
import { AuthProvider } from '@/contexts/AuthContext';

export const metadata = {
    title: 'SGEC',
    description: 'Sistema Gestão de Espaços Corporativos',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="pt-BR">
            <body>
                <AuthProvider>
                    <AccessibilityWidget />
                    {children}
                </AuthProvider>
            </body>
        </html>
    );
}
