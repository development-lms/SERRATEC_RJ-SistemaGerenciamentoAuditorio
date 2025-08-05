'use client';

import React, {
    createContext,
    useContext,
    useState,
    useEffect,
    ReactNode,
} from 'react';
import axios from 'axios';
import { useAuth } from './AuthContext';

interface NotificationContextType {
    pendingBookingsCount: number;
    fetchPendingBookingsCount: () => void;
    isLoading: boolean;
}

const NotificationContext = createContext<NotificationContextType | undefined>(
    undefined,
);

interface NotificationProviderProps {
    children: ReactNode;
}

export function NotificationProvider({ children }: NotificationProviderProps) {
    const [pendingBookingsCount, setPendingBookingsCount] = useState(0);
    const [isLoading, setIsLoading] = useState(false);
    const { user, token, isAuthenticated } = useAuth();

    const fetchPendingBookingsCount = async () => {
        if (!isAuthenticated || !token) {
            setPendingBookingsCount(0);
            return;
        }

        if (!user?.roles?.includes('ROLE_MANAGER')) {
            setPendingBookingsCount(0);
            return;
        }

        setIsLoading(true);

        try {
            const headers = { Authorization: `Bearer ${token}` };
            const response = await axios.get(
                'http://localhost:8080/manager/scheduling/status/PENDING',
                { headers },
            );

            const userCompanyId = user?.companyId;
            let count = 0;

            if (userCompanyId) {
                const filteredData = response.data.filter(
                    (booking: any) => booking.companyId === userCompanyId,
                );
                count = filteredData.length;
            } else {
                count = response.data.length;
            }

            setPendingBookingsCount(count);

        } catch (error) {
            console.error('Erro ao buscar agendamentos pendentes:', error);
            setPendingBookingsCount(0);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (isAuthenticated) {
            fetchPendingBookingsCount();
            const interval = setInterval(fetchPendingBookingsCount, 30000);
            return () => clearInterval(interval);
        } else {
            setPendingBookingsCount(0);
        }
    }, [isAuthenticated, user, token]);

    return (
        <NotificationContext.Provider
            value={{
                pendingBookingsCount,
                fetchPendingBookingsCount,
                isLoading,
            }}
        >
            {children}
        </NotificationContext.Provider>
    );
}

export function useNotifications() {
    const context = useContext(NotificationContext);
    if (context === undefined) {
        throw new Error(
            'useNotifications deve ser usado dentro de um NotificationProvider',
        );
    }
    return context;
}