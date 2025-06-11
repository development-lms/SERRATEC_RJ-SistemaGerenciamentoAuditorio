import './globals.css';
import React from 'react';
import AccessibilityWidget from '@/components/ui/acessibilityWidget';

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
        <html lang="en">
            <body>
                <AccessibilityWidget />
                {children}
            </body>
        </html>
    );
}
