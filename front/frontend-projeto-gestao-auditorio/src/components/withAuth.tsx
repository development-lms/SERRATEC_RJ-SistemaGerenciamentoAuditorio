'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect, ComponentType, useState } from 'react';
import { notFound } from 'next/navigation';

export function withAuth<P extends object>(
    WrappedComponent: ComponentType<P>,
    allowedRoles: string[],
) {
    const WithAuthComponent = (props: P) => {
        const { isAuthenticated, user, hasRole } = useAuth();
        const router = useRouter();
        const [isChecking, setIsChecking] = useState(true);
        const [isAuthorized, setIsAuthorized] = useState(false);

        useEffect(() => {
            if (user === undefined) {
                return;
            }

            if (!isAuthenticated) {
                router.replace('/login');
                return;
            }

            const authorized = allowedRoles.some((role) => hasRole(role));

            setIsAuthorized(authorized);
            setIsChecking(false);
        }, [isAuthenticated, user, router, hasRole]);

        if (isChecking) {
            return <div>Verificando acesso...</div>;
        }

        if (!isAuthorized) {
            notFound();
            return null;
        }

        return <WrappedComponent {...props} />;
    };

    WithAuthComponent.displayName = `withAuth(${WrappedComponent.displayName || WrappedComponent.name || 'Component'})`;

    return WithAuthComponent;
}
