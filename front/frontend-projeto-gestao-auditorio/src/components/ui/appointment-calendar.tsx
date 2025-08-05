'use client';

import React, { useState, useEffect, useCallback } from 'react';
import {
    CalendarIcon,
    ChevronLeft,
    ChevronRight,
    Plus,
    Search,
    Settings,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import AppointmentModal from './appointment-modal';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { useAuth } from '@/contexts/AuthContext';
import { Venue, VenueApiResponse } from '@/interfaces';


function parseApiDate(dateString: string | null | undefined): Date {
    if (!dateString) {
        return new Date(NaN);
    }
    if (!dateString.endsWith('Z')) {
        return new Date(dateString + 'Z');
    }
    return new Date(dateString);
}

interface Appointment {
    schedulingId: string;
    name: string;
    description: string;
    startAt: string;
    endAt: string;
    createdAt: string;
    createdBy: string;
    companyId: string;
    venueId: string;
    cnpj?: string;
    equipmentsId: string[] | null;
    updateAt: string | null;
}

interface ApiPageResponse<T> {
    content: T[];
    totalPages: number;
    totalElements: number;
}

const DayAppointmentsModal = ({
    isOpen,
    onClose,
    date,
    appointments,
    venues,
}: {
    isOpen: boolean;
    onClose: () => void;
    date: Date | null;
    appointments: Appointment[];
    venues: Venue[];
}) => {
    if (!isOpen || !date) return null;

    const getVenueName = (venueId: string) => {
        return (
            venues.find((v) => v.venueId === venueId)?.name ||
            'Espaço desconhecido'
        );
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>
                        Agendamentos para {date.toLocaleDateString('pt-BR')}
                    </DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4 max-h-[60vh] overflow-y-auto">
                    {appointments.length > 0 ? (
                        appointments
                            .sort(
                                (a, b) =>
                                    parseApiDate(a.startAt).getTime() -
                                    parseApiDate(b.startAt).getTime(),
                            )
                            .map((appt) => (
                                <div
                                    key={appt.schedulingId}
                                    className="p-3 bg-gray-100 dark:bg-gray-800 rounded-lg"
                                >
                                    <p className="font-bold">{appt.name}</p>
                                    <p className="text-sm text-gray-600 dark:text-gray-300">
                                        {parseApiDate(
                                            appt.startAt,
                                        ).toLocaleTimeString('pt-BR', {
                                            hour: '2-digit',
                                            minute: '2-digit',
                                            timeZone: 'UTC',
                                        })}{' '}
                                        -
                                        {parseApiDate(appt.endAt).toLocaleTimeString(
                                            'pt-BR',
                                            {
                                                hour: '2-digit',
                                                minute: '2-digit',
                                                timeZone: 'UTC',
                                            },
                                        )}
                                    </p>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">
                                        Espaço: {getVenueName(appt.venueId)}
                                    </p>
                                </div>
                            ))
                    ) : (
                        <p>Nenhum agendamento para este dia.</p>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default function AppointmentCalendar() {
    const { user, hasRole, token } = useAuth();
    const currentDate = new Date();
    const [month, setMonth] = useState(currentDate.getMonth());
    const [year, setYear] = useState(currentDate.getFullYear());
    const [selectedDate, setSelectedDate] = useState(currentDate);
    const [view, setView] = useState('week');

    const [isAppointmentModalOpen, setIsAppointmentModalOpen] = useState(false);
    const [venues, setVenues] = useState<Venue[]>([]);
    const [availableTimes, setAvailableTimes] = useState<string[]>([]);
    const [loadingAvailableTimes, setLoadingAvailableTimes] = useState(false);
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [allCompanies, setAllCompanies] = useState<
        { id: string; cnpj: string }[]
    >([]);
    const [companyFilter, setCompanyFilter] = useState<string>('all');

    const [isDayModalOpen, setIsDayModalOpen] = useState(false);
    const [dayModalDate, setDayModalDate] = useState<Date | null>(null);

    const userRoleNormalized: 'COLLABORATOR' | 'MANAGER' | null = hasRole(
        'ROLE_COLLABORATOR',
    )
        ? 'COLLABORATOR'
        : hasRole('ROLE_MANAGER')
          ? 'MANAGER'
          : null;

    useEffect(() => {
        if (token) {
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        } else {
            delete axios.defaults.headers.common['Authorization'];
        }
    }, [token]);

    const fetchAppointments = useCallback(async () => {
        if (!user || !token) return setAppointments([]);

        const isAdmin = hasRole('ROLE_ADMIN');
        const isManager = hasRole('ROLE_MANAGER');
        const isCollaborator = hasRole('ROLE_COLLABORATOR');

        let endpoint = '';
        if (isAdmin) endpoint = 'http://localhost:8080/admin/scheduling';
        else if (isManager)
            endpoint = 'http://localhost:8080/manager/scheduling';
        else if (isCollaborator)
            endpoint = 'http://localhost:8080/collaborator/scheduling';
        else return;

        try {
            const response =
                await axios.get<ApiPageResponse<Appointment>>(endpoint);
            const fetchedAppointments = response.data?.content || [];
            setAppointments(fetchedAppointments);

            if (isAdmin) {
                const companies = fetchedAppointments.reduce(
                    (acc, curr) => {
                        if (
                            curr.companyId &&
                            !acc.some((c) => c.id === curr.companyId)
                        ) {
                            acc.push({
                                id: curr.companyId,
                                cnpj: curr.cnpj || 'CNPJ não informado',
                            });
                        }
                        return acc;
                    },
                    [] as { id: string; cnpj: string }[],
                );
                setAllCompanies(companies);
            }
        } catch (error) {
            console.error(
                `Erro ao buscar agendamentos para ${endpoint}:`,
                error,
            );
            toast.error('Não foi possível carregar os agendamentos.');
            setAppointments([]);
        }
    }, [user, token, hasRole]);

    useEffect(() => {
        const fetchVenues = async () => {
            if (!token) return;
            try {
                const response = await axios.get<VenueApiResponse>(
                    'http://localhost:8080/venue',
                );
                setVenues(response.data?.content || []);
            } catch (error) {
                console.error('Erro ao buscar espaços:', error);
                toast.error('Erro ao carregar a lista de espaços.');
            }
        };
        fetchVenues();
    }, [token]);

    useEffect(() => {
        if (user) {
            fetchAppointments();
        }
    }, [user, fetchAppointments]);

    const fetchAvailableTimes = useCallback(
        async (venueId: string, subVenueId: string | null, date: Date) => {
            setLoadingAvailableTimes(true);
            setAvailableTimes([]);
            const selectedVenue = venues.find((v) => v.venueId === venueId);
            if (!selectedVenue) {
                toast.error('Espaço não encontrado.');
                setLoadingAvailableTimes(false);
                return;
            }
            if (selectedVenue.venueType === 'AUDITORIUM') {
                setLoadingAvailableTimes(false);
                return;
            }
            try {
                const dayOfWeek = date
                    .toLocaleDateString('en-US', { weekday: 'long' })
                    .toUpperCase();
                let effectiveOpeningTime =
                    selectedVenue.openingTime || '00:00:00';
                let effectiveClosingTime =
                    selectedVenue.closingTime || '23:59:59';
                if (selectedVenue.divisible && subVenueId) {
                    const selectedSubVenue = selectedVenue.subVenues?.find(
                        (sv) => sv.id === subVenueId,
                    );
                    if (selectedSubVenue) {
                        effectiveOpeningTime = selectedSubVenue.openingTime;
                        effectiveClosingTime = selectedSubVenue.closingTime;
                    }
                }
                const daySpecificHours = selectedVenue.openingHours?.find(
                    (oh) => oh.dayOfWeek === dayOfWeek,
                );
                if (daySpecificHours) {
                    effectiveOpeningTime = daySpecificHours.openingTime;
                    effectiveClosingTime = daySpecificHours.closingTime;
                }
                const times = [];
                const [openH, openM] = effectiveOpeningTime
                    .split(':')
                    .map(Number);
                const [closeH, closeM] = effectiveClosingTime
                    .split(':')
                    .map(Number);
                let currentHour = openH;
                let currentMinute = openM;
                const now = new Date();
                const isTodaySelected =
                    date.toDateString() === now.toDateString();
                while (
                    currentHour < closeH ||
                    (currentHour === closeH && currentMinute < closeM)
                ) {
                    const slotDateTime = new Date(date);
                    slotDateTime.setHours(currentHour, currentMinute, 0, 0);
                    if (
                        isTodaySelected &&
                        slotDateTime.getTime() <= now.getTime()
                    ) {
                        currentMinute += 30;
                        if (currentMinute >= 60) {
                            currentHour += 1;
                            currentMinute -= 60;
                        }
                        continue;
                    }
                    const timeSlotStart = slotDateTime.getTime();
                    const timeSlotEnd = new Date(
                        slotDateTime.getTime() + 30 * 60000,
                    ).getTime();
                    
                    const isBooked = appointments.some((appointment) => {
                        const existingStart = parseApiDate(appointment.startAt).getTime();
                        const existingEnd = parseApiDate(appointment.endAt).getTime();
                        return (
                            timeSlotStart < existingEnd &&
                            timeSlotEnd > existingStart
                        );
                    });

                    if (!isBooked) {
                        times.push(
                            `${String(currentHour).padStart(2, '0')}:${String(
                                currentMinute,
                            ).padStart(2, '0')}`,
                        );
                    }
                    currentMinute += 30;
                    if (currentMinute >= 60) {
                        currentHour += 1;
                        currentMinute -= 60;
                    }
                }
                setAvailableTimes(times);
            } catch (error) {
                console.error('Erro ao buscar horários disponíveis:', error);
                toast.error('Erro ao carregar horários disponíveis.');
            } finally {
                setLoadingAvailableTimes(false);
            }
        },
        [venues, appointments],
    );

    const companyColors = [
        'bg-blue-500',
        'bg-emerald-500',
        'bg-purple-500',
        'bg-amber-500',
        'bg-pink-500',
        'bg-sky-500',
    ];
    const getCompanyColor = (companyId: string) => {
        if (!companyId) return 'bg-gray-500';
        const hash = companyId
            .split('')
            .reduce((acc, char) => char.charCodeAt(0) + ((acc << 5) - acc), 0);
        const index = Math.abs(hash % companyColors.length);
        return companyColors[index];
    };

    const filteredAppointments =
        hasRole('ROLE_ADMIN') && companyFilter !== 'all'
            ? appointments.filter((appt) => appt.companyId === companyFilter)
            : appointments;

    const getAppointmentsForDate = (date: Date): Appointment[] => {
        return filteredAppointments.filter((appointment) => {
            const apptDate = parseApiDate(appointment.startAt);
            return (
                apptDate.getDate() === date.getDate() &&
                apptDate.getMonth() === date.getMonth() &&
                apptDate.getFullYear() === date.getFullYear()
            );
        });
    };

    const getDaysInMonth = (month: number, year: number) =>
        new Date(year, month + 1, 0).getDate();
    const getFirstDayOfMonth = (month: number, year: number) =>
        new Date(year, month, 1).getDay();
    const generateCalendarDays = () => {
        const daysInMonth = getDaysInMonth(month, year);
        const firstDay = getFirstDayOfMonth(month, year);
        const days = [];
        for (let i = 0; i < firstDay; i++) days.push(null);
        for (let i = 1; i <= daysInMonth; i++) days.push(i);
        return days;
    };
    const getMonthName = (month: number) =>
        new Date(year, month).toLocaleString('pt-BR', { month: 'long' });
    const previousMonth = () => {
        const newDate = new Date(year, month - 1, 1);
        setMonth(newDate.getMonth());
        setYear(newDate.getFullYear());
    };
    const nextMonth = () => {
        const newDate = new Date(year, month + 1, 1);
        setMonth(newDate.getMonth());
        setYear(newDate.getFullYear());
    };
    const getWeekDays = () => {
        const date = new Date(selectedDate);
        const day = date.getDay();
        const diff = date.getDate() - day + (day === 0 ? -6 : 1);
        const monday = new Date(date.setDate(diff));
        const weekDays = [];
        for (let i = 0; i < 7; i++) {
            const nextDay = new Date(monday);
            nextDay.setDate(monday.getDate() + i);
            weekDays.push(nextDay);
        }
        return weekDays;
    };
    const timeSlots = Array.from({ length: (21 - 8) * 2 }, (_, i) => {
        const totalMinutes = 8 * 60 + i * 30;
        const hour = Math.floor(totalMinutes / 60);
        const minute = totalMinutes % 60;
        return `${String(hour).padStart(2, '0')}:${String(minute).padStart(
            2,
            '0',
        )}`;
    });
    const formatDateHeader = (date: Date) =>
        date.toLocaleDateString('pt-BR', {
            month: 'long',
            day: 'numeric',
            year: 'numeric',
        });
    const getDayName = (date: Date) =>
        date.toLocaleDateString('pt-BR', { weekday: 'short' }).toUpperCase();
    const isToday = (date: Date) =>
        new Date().toDateString() === date.toDateString();
    const isSelected = (date: Date) =>
        selectedDate.toDateString() === date.toDateString();
    const handleDateSelect = (date: Date | null) => {
        if (date) setSelectedDate(date);
    };
    const goToToday = () => {
        const today = new Date();
        setSelectedDate(today);
        setMonth(today.getMonth());
        setYear(today.getFullYear());
    };

    const handleDayHeaderClick = (date: Date) => {
        setDayModalDate(date);
        setIsDayModalOpen(true);
    };

    const handleNavigation = (direction: 'prev' | 'next') => {
        const newDate = new Date(selectedDate);
        const step = direction === 'prev' ? -1 : 1;
        if (view === 'day') newDate.setDate(newDate.getDate() + step);
        else if (view === 'week') newDate.setDate(newDate.getDate() + step * 7);
        else newDate.setMonth(newDate.getMonth() + step);
        setSelectedDate(newDate);
        setMonth(newDate.getMonth());
        setYear(newDate.getFullYear());
    };

    const renderMonthView = () => {
        const days = generateCalendarDays();
        return (
            <div className="grid grid-cols-7 gap-1">
                {['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB'].map(
                    (day) => (
                        <div
                            key={day}
                            className="p-2 text-center text-sm font-medium text-gray-700"
                        >
                            {day}
                        </div>
                    ),
                )}
                {days.map((day, index) => {
                    if (day === null)
                        return (
                            <div
                                key={`empty-${index}`}
                                className="h-24 border border-gray-100"
                            ></div>
                        );
                    const date = new Date(year, month, day);
                    return (
                        <div
                            key={`day-${day}`}
                            className="h-24 border border-gray-100 p-1"
                            onClick={() => handleDateSelect(date)}
                        >
                            <button
                                className={`h-6 w-6 rounded-full text-xs flex items-center justify-center ${
                                    isToday(date)
                                        ? 'bg-teal-600 text-white'
                                        : isSelected(date)
                                          ? 'bg-teal-100 text-teal-800'
                                          : 'hover:bg-gray-200'
                                }`}
                            >
                                {day}
                            </button>
                            <div className="text-xs mt-1 space-y-1">
                                {getAppointmentsForDate(date)
                                    .slice(0, 2)
                                    .map((appt) => (
                                        <div
                                            key={appt.schedulingId}
                                            className={`rounded px-1 truncate ${getCompanyColor(
                                                appt.companyId,
                                            )} text-white`}
                                            title={appt.name}
                                        >
                                            {appt.name}
                                        </div>
                                    ))}
                                {getAppointmentsForDate(date).length > 2 && (
                                    <div
                                        className="text-gray-500 cursor-pointer"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handleDayHeaderClick(date);
                                        }}
                                    >
                                        ... mais
                                    </div>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        );
    };

    const renderWeekView = () => {
        const weekDays = getWeekDays();
        return (
            <div className="flex flex-col">
                <div className="grid grid-cols-8 border-b">
                    <div className="p-2 border-r"></div>
                    {weekDays.map((date, index) => (
                        <div
                            key={index}
                            className="p-2 text-center border-r last:border-r-0"
                        >
                            <div className="text-xs text-gray-500">
                                {getDayName(date)}
                            </div>
                            <div
                                onClick={() => handleDayHeaderClick(date)}
                                className={`text-sm font-medium rounded-full w-7 h-7 flex items-center justify-center mx-auto mt-1 cursor-pointer ${
                                    isToday(date) ? 'bg-teal-600 text-white' : ''
                                }`}
                            >
                                {date.getDate()}
                            </div>
                        </div>
                    ))}
                </div>
                <div className="grid grid-cols-8">
                    <div className="border-r">
                        {timeSlots.map((time) => (
                            <div
                                key={time}
                                className="h-16 border-b last:border-b-0 px-2 text-xs text-gray-500 text-right pr-2"
                            >
                                {time}
                            </div>
                        ))}
                    </div>
                    {weekDays.map((date, dayIndex) => {
                        const dayAppointments = getAppointmentsForDate(date);
                        const appointmentsByVenue = dayAppointments.reduce(
                            (acc, appt) => {
                                (acc[appt.venueId] =
                                    acc[appt.venueId] || []).push(appt);
                                return acc;
                            },
                            {} as Record<string, Appointment[]>,
                        );

                        return (
                            <div
                                key={dayIndex}
                                className="border-r last:border-r-0 relative"
                            >
                                {timeSlots.map((time) => (
                                    <div
                                        key={time}
                                        className="h-16 border-b last:border-b-0"
                                    ></div>
                                ))}
                                {Object.values(appointmentsByVenue).flatMap(
                                    (venueAppointments) => {
                                        return venueAppointments.map(
                                            (appointment, indexInSlot) => {
                                                const start = parseApiDate(appointment.startAt);
                                                const end = parseApiDate(appointment.endAt);
                                                
                                                const startTimeInMinutes = start.getHours() * 60 + start.getMinutes();
                                                const durationInMinutes = (end.getTime() - start.getTime()) / (1000 * 60);
                                                
                                                const top = ((startTimeInMinutes - 8 * 60) / 60) * 64;
                                                const height = (durationInMinutes / 60) * 64;
                                                
                                                const totalInSlot = venueAppointments.length;
                                                const width = `${100 / totalInSlot}%`;
                                                const left = `${(100 / totalInSlot) * indexInSlot}%`;
                                                
                                                const color = hasRole('ROLE_ADMIN')
                                                    ? getCompanyColor(appointment.companyId)
                                                    : 'bg-blue-500';

                                                return (
                                                    <div
                                                        key={
                                                            appointment.schedulingId
                                                        }
                                                        className={`absolute rounded-md p-1 text-white cursor-pointer overflow-hidden ${color}`}
                                                        style={{
                                                            top: `${top}px`,
                                                            height: `${height}px`,
                                                            width,
                                                            left,
                                                            zIndex:
                                                                10 +
                                                                indexInSlot,
                                                        }}
                                                        title={`${
                                                            appointment.name
                                                        } (${
                                                            appointment.cnpj ||
                                                            'N/A'
                                                        })`}
                                                    >
                                                        <p className="text-xs font-bold truncate">
                                                            {appointment.name}
                                                        </p>
                                                        {hasRole(
                                                            'ROLE_ADMIN',
                                                        ) && (
                                                            <p className="text-[10px] opacity-80 truncate">
                                                                {
                                                                    appointment.cnpj
                                                                }
                                                            </p>
                                                        )}
                                                    </div>
                                                );
                                            },
                                        );
                                    },
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        );
    };

    const renderDayView = () => {
        const dayAppointments = getAppointmentsForDate(selectedDate);
        return (
            <div className="flex flex-col">
                <div className="grid grid-cols-2 border-b">
                    <div className="p-2 border-r"></div>
                    <div className="p-2 text-center">
                        <div className="text-xs text-gray-500">
                            {getDayName(selectedDate)}
                        </div>
                        <div
                            className={`text-sm font-medium rounded-full w-7 h-7 flex items-center justify-center mx-auto mt-1 ${
                                isToday(selectedDate)
                                    ? 'bg-teal-600 text-white'
                                    : ''
                            }`}
                        >
                            {selectedDate.getDate()}
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-2">
                    <div className="border-r">
                        {timeSlots.map((time) => (
                            <div
                                key={time}
                                className="h-16 border-b last:border-b-0 px-2 text-xs text-gray-500 text-right pr-2"
                            >
                                {time}
                            </div>
                        ))}
                    </div>
                    <div className="relative">
                        {timeSlots.map((time) => (
                            <div
                                key={time}
                                className="h-16 border-b last:border-b-0"
                            ></div>
                        ))}
                        {dayAppointments.map((appointment) => {
                            const start = parseApiDate(appointment.startAt);
                            const end = parseApiDate(appointment.endAt);
                            
                            const startTimeInMinutes = start.getHours() * 60 + start.getMinutes();
                            const durationInMinutes = (end.getTime() - start.getTime()) / (1000 * 60);
                            
                            const top = ((startTimeInMinutes - 8 * 60) / 60) * 64;
                            const height = (durationInMinutes / 60) * 64;
                            
                            const color = hasRole('ROLE_ADMIN')
                                ? getCompanyColor(appointment.companyId)
                                : 'bg-blue-500';

                            return (
                                <div
                                    key={appointment.schedulingId}
                                    className={`absolute rounded-md p-2 left-0 right-0 mx-1 text-white cursor-pointer ${color}`}
                                    style={{
                                        top: `${top}px`,
                                        height: `${height}px`,
                                        zIndex: 10,
                                    }}
                                    title={`${appointment.name} - ${appointment.description}`}
                                >
                                    <div className="text-xs font-bold">
                                        {appointment.name}
                                    </div>
                                    <div className="text-xs opacity-80">
                                        {`${String(
                                            start.getHours(),
                                        ).padStart(2, '0')}:${String(
                                            start.getMinutes(),
                                        ).padStart(2, '0')}`}{' '}
                                        -
                                        {` ${String(end.getHours()).padStart(
                                            2,
                                            '0',
                                        )}:${String(
                                            end.getMinutes(),
                                        ).padStart(2, '0')}`}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="flex h-screen bg-gray-50">
            <div className="w-64 bg-gray-100 border-r p-4 flex flex-col">
                <div className="flex items-center gap-2 mb-6">
                    <CalendarIcon className="h-6 w-6 text-teal-600" />
                    <h1 className="text-xl font-semibold text-gray-800">
                        Calendário
                    </h1>
                </div>
                <Button
                    className="mb-6 bg-blue-500 hover:bg-blue-600"
                    onClick={() => setIsAppointmentModalOpen(true)}
                >
                    <Plus className="h-4 w-4 mr-2" /> Agendar
                </Button>
                <div className="mb-6">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-sm font-medium text-gray-700">
                            {getMonthName(month)} {year}
                        </h2>
                        <div className="flex items-center gap-1">
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={previousMonth}
                                className="h-6 w-6"
                            >
                                <ChevronLeft className="h-4 w-4" />
                            </Button>
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={nextMonth}
                                className="h-6 w-6"
                            >
                                <ChevronRight className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                    <div className="grid grid-cols-7 gap-1 text-center">
                        {['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB'].map(
                            (day, idx) => (
                                <div
                                    key={`${day}-${idx}`}
                                    className="text-xs font-medium text-gray-500"
                                >
                                    {day}
                                </div>
                            ),
                        )}
                        {generateCalendarDays().map((day, index) => {
                            if (day === null)
                                return (
                                    <div
                                        key={`empty-${index}`}
                                        className="h-6"
                                    ></div>
                                );
                            const date = new Date(year, month, day);
                            return (
                                <button
                                    key={`day-${day}`}
                                    className={`h-6 w-6 rounded-full text-xs flex items-center justify-center mx-auto ${
                                        isToday(date)
                                            ? 'bg-teal-600 text-white'
                                            : isSelected(date)
                                              ? 'bg-teal-100 text-teal-800'
                                              : 'hover:bg-gray-200'
                                    }`}
                                    onClick={() => handleDateSelect(date)}
                                >
                                    {day}
                                </button>
                            );
                        })}
                    </div>
                </div>
                {hasRole('ROLE_ADMIN') && (
                    <div className="mb-6">
                        <h2 className="text-sm font-medium text-gray-700 mb-2">
                            Filtrar por Empresa
                        </h2>
                        <Select
                            value={companyFilter}
                            onValueChange={setCompanyFilter}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Selecione uma empresa" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">
                                    Todas as Empresas
                                </SelectItem>
                                {allCompanies.map((company) => (
                                    <SelectItem
                                        key={company.id}
                                        value={company.id}
                                    >
                                        {company.cnpj}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                )}
                <div className="mt-auto">
                    <h2 className="text-sm font-medium text-gray-700 mb-2">
                        Próximos Agendamentos
                    </h2>
                    <div className="space-y-2">
                        {filteredAppointments.length > 0 ? (
                            filteredAppointments
                                .filter((a) => parseApiDate(a.startAt) > new Date())
                                .slice(0, 4)
                                .map((appt) => (
                                    <div
                                        key={appt.schedulingId}
                                        className="flex items-center gap-2"
                                    >
                                        <div
                                            className={`w-3 h-3 rounded-full ${getCompanyColor(
                                                appt.companyId,
                                            )}`}
                                        ></div>
                                        <span className="text-sm text-gray-700 truncate">
                                            {appt.name} (
                                            {parseApiDate(
                                                appt.startAt,
                                            ).toLocaleDateString('pt-BR')}
                                            )
                                        </span>
                                    </div>
                                ))
                        ) : (
                            <span className="text-sm text-gray-500">
                                Nenhum agendamento futuro.
                            </span>
                        )}
                    </div>
                </div>
            </div>
            <div className="flex-1 flex flex-col">
                <div className="bg-white border-b p-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Button variant="outline" onClick={goToToday}>
                            Hoje
                        </Button>
                        <div className="flex items-center gap-1">
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleNavigation('prev')}
                            >
                                <ChevronLeft className="h-4 w-4" />
                            </Button>
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleNavigation('next')}
                            >
                                <ChevronRight className="h-4 w-4" />
                            </Button>
                        </div>
                        <h2 className="text-lg font-medium text-gray-800">
                            {formatDateHeader(selectedDate)}
                        </h2>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="relative">
                            <Search className="h-4 w-4 absolute left-2.5 top-2.5 text-gray-500" />
                            <Input
                                placeholder="Pesquisar"
                                className="pl-9 w-64 bg-gray-100 border-gray-200"
                            />
                        </div>
                        <Button variant="ghost" size="icon">
                            <Settings className="h-5 w-5 text-gray-700" />
                        </Button>
                        <Tabs defaultValue={view} onValueChange={setView}>
                            <TabsList>
                                <TabsTrigger value="day">Dia</TabsTrigger>
                                <TabsTrigger value="week">Semana</TabsTrigger>
                                <TabsTrigger value="month">Mês</TabsTrigger>
                            </TabsList>
                        </Tabs>
                    </div>
                </div>
                <div className="flex-1 p-4 overflow-auto">
                    <Card className="border border-gray-200 rounded-lg overflow-hidden shadow-sm h-full">
                        {view === 'day' && renderDayView()}
                        {view === 'week' && renderWeekView()}
                        {view === 'month' && renderMonthView()}
                    </Card>
                </div>
            </div>
            {isAppointmentModalOpen && (
                <AppointmentModal
                    isOpen={isAppointmentModalOpen}
                    onClose={() => setIsAppointmentModalOpen(false)}
                    venues={venues}
                    fetchAvailableTimes={fetchAvailableTimes}
                    availableTimes={availableTimes}
                    loadingTimes={loadingAvailableTimes}
                    userRole={userRoleNormalized}
                    onAppointmentCreated={fetchAppointments}
                />
            )}
            <DayAppointmentsModal
                isOpen={isDayModalOpen}
                onClose={() => setIsDayModalOpen(false)}
                date={dayModalDate}
                appointments={
                    dayModalDate ? getAppointmentsForDate(dayModalDate) : []
                }
                venues={venues}
            />
        </div>
    );
}