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
import AppointmentModal from './appointment-modal';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { useAuth } from '@/contexts/AuthContext';
import { Venue, VenueApiResponse, Appointment } from '@/interfaces';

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

    useEffect(() => {
        const fetchVenues = async () => {
            if (!token) return;
            try {
                const response = await axios.get<VenueApiResponse>(
                    'http://localhost:8080/venue',
                );
                if (Array.isArray(response.data.content)) {
                    setVenues(response.data.content);
                } else {
                    setVenues([]);
                }
            } catch (error) {
                console.error('Erro ao buscar espaços:', error);
                toast.error('Erro ao carregar a lista de espaços.');
            }
        };
        fetchVenues();
    }, [token]);

    useEffect(() => {
        const fetchAppointments = async () => {
            if (!user || !userRoleNormalized || !token) {
                setAppointments([]);
                return;
            }
            let baseUrl = '';
            if (userRoleNormalized === 'COLLABORATOR') {
                baseUrl = 'http://localhost:8080/collaborator/scheduling';
            } else if (userRoleNormalized === 'MANAGER') {
                baseUrl = 'http://localhost:8080/manager/scheduling';
            } else {
                return;
            }
            try {
                const response = await axios.get(baseUrl);

                console.log('Resposta da API de agendamentos:', response.data);

                if (response.data && Array.isArray(response.data.content)) {
                    console.log(
                        "Detectado formato paginado. Extraindo 'content'.",
                    );
                    setAppointments(response.data.content);
                } else if (Array.isArray(response.data)) {
                    console.log('Detectado formato de array simples.');
                    setAppointments(response.data);
                } else {
                    console.warn(
                        'A API de agendamentos não retornou um formato esperado. Resetando para array vazio.',
                    );
                    setAppointments([]);
                }
            } catch (error) {
                console.error('Erro ao buscar agendamentos:', error);
                setAppointments([]);
            }
        };
        fetchAppointments();
    }, [month, year, view, user, userRoleNormalized, token]);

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
                        const existingStart = new Date(
                            appointment.startAt,
                        ).getTime();
                        const existingEnd = new Date(
                            appointment.endAt,
                        ).getTime();
                        return (
                            timeSlotStart < existingEnd &&
                            timeSlotEnd > existingStart
                        );
                    });

                    if (!isBooked) {
                        times.push(
                            `${String(currentHour).padStart(2, '0')}:${String(currentMinute).padStart(2, '0')}`,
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
        setSelectedDate((prev) => {
            const newDate = new Date(prev);
            newDate.setMonth(newDate.getMonth() - 1);
            setMonth(newDate.getMonth());
            setYear(newDate.getFullYear());
            return newDate;
        });
    };
    const nextMonth = () => {
        setSelectedDate((prev) => {
            const newDate = new Date(prev);
            newDate.setMonth(newDate.getMonth() + 1);
            setMonth(newDate.getMonth());
            setYear(newDate.getFullYear());
            return newDate;
        });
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
        return `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
    });
    const getAppointmentsForDate = (date: Date) => {
        if (!Array.isArray(appointments)) return [];
        return appointments
            .filter((appointment) => {
                const apptDate = new Date(appointment.startAt);
                return (
                    apptDate.getDate() === date.getDate() &&
                    apptDate.getMonth() === date.getMonth() &&
                    apptDate.getFullYear() === date.getFullYear()
                );
            })
            .map((appointment) => {
                const start = new Date(appointment.startAt);
                const end = new Date(appointment.endAt);
                return {
                    id: appointment.id,
                    title: appointment.title,
                    start: `${String(start.getHours()).padStart(2, '0')}:${String(start.getMinutes()).padStart(2, '0')}`,
                    end: `${String(end.getHours()).padStart(2, '0')}:${String(end.getMinutes()).padStart(2, '0')}`,
                    color: 'bg-blue-500',
                };
            });
    };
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

    const renderMonthView = () => {
        const days = generateCalendarDays();
        return (
            <div className="grid grid-cols-7 gap-1">
                {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map(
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
                    if (day === null) {
                        return (
                            <div
                                key={`empty-${index}`}
                                className="h-24 border border-gray-100"
                            ></div>
                        );
                    }
                    const date = new Date(year, month, day);
                    const isCurrentDay = isToday(date);
                    const isSelectedDay = isSelected(date);
                    return (
                        <div
                            key={`day-${day}`}
                            className="h-24 border border-gray-100 p-1"
                        >
                            <button
                                className={`h-6 w-6 rounded-full text-xs flex items-center justify-center ${isCurrentDay ? 'bg-teal-600 text-white' : isSelectedDay ? 'bg-teal-100 text-teal-800' : 'hover:bg-gray-200 text-gray-700'}`}
                                onClick={() => handleDateSelect(date)}
                            >
                                {day}
                            </button>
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
                                className={`text-sm font-medium rounded-full w-7 h-7 flex items-center justify-center mx-auto mt-1 ${isToday(date) ? 'bg-teal-600 text-white' : isSelected(date) ? 'bg-teal-100' : ''}`}
                            >
                                {date.getDate()}
                            </div>
                        </div>
                    ))}
                </div>
                <div className="grid grid-cols-8">
                    <div className="border-r">
                        {timeSlots.map((time, index) => (
                            <div
                                key={index}
                                className="h-16 border-b last:border-b-0 px-2 text-xs text-gray-500 text-right pr-2"
                            >
                                {time}
                            </div>
                        ))}
                    </div>
                    {weekDays.map((date, dayIndex) => (
                        <div
                            key={dayIndex}
                            className="border-r last:border-r-0 relative"
                        >
                            {timeSlots.map((_, timeIndex) => (
                                <div
                                    key={timeIndex}
                                    className="h-16 border-b last:border-b-0"
                                ></div>
                            ))}
                            {getAppointmentsForDate(date).map((appointment) => {
                                const [startHour, startMinute] =
                                    appointment.start.split(':').map(Number);
                                const [endHour, endMinute] = appointment.end
                                    .split(':')
                                    .map(Number);
                                const startTimeInHours =
                                    startHour + startMinute / 60;
                                const endTimeInHours = endHour + endMinute / 60;
                                const top = (startTimeInHours - 8) * 64;
                                const height =
                                    (endTimeInHours - startTimeInHours) * 64;

                                return (
                                    <div
                                        key={appointment.id}
                                        className={`absolute rounded-md p-2 left-0 right-0 mx-1 ${appointment.color} text-white`}
                                        style={{
                                            top: `${top}px`,
                                            height: `${height}px`,
                                        }}
                                    >
                                        <div className="text-xs font-medium truncate">
                                            {appointment.title}
                                        </div>
                                        <div className="text-xs opacity-80">
                                            {appointment.start} -{' '}
                                            {appointment.end}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    ))}
                </div>
            </div>
        );
    };

    const renderDayView = () => {
        return (
            <div className="flex flex-col">
                <div className="grid grid-cols-2 border-b">
                    <div className="p-2 border-r"></div>
                    <div className="p-2 text-center">
                        <div className="text-xs text-gray-500">
                            {getDayName(selectedDate)}
                        </div>
                        <div
                            className={`text-sm font-medium rounded-full w-7 h-7 flex items-center justify-center mx-auto mt-1 ${isToday(selectedDate) ? 'bg-teal-600 text-white' : ''}`}
                        >
                            {selectedDate.getDate()}
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-2">
                    <div className="border-r">
                        {timeSlots.map((time, index) => (
                            <div
                                key={index}
                                className="h-16 border-b last:border-b-0 px-2 text-xs text-gray-500 text-right pr-2"
                            >
                                {time}
                            </div>
                        ))}
                    </div>
                    <div className="relative">
                        {timeSlots.map((_, timeIndex) => (
                            <div
                                key={timeIndex}
                                className="h-16 border-b last:border-b-0"
                            ></div>
                        ))}
                        {getAppointmentsForDate(selectedDate).map(
                            (appointment) => {
                                const [startHour, startMinute] =
                                    appointment.start.split(':').map(Number);
                                const [endHour, endMinute] = appointment.end
                                    .split(':')
                                    .map(Number);
                                const startTimeInHours =
                                    startHour + startMinute / 60;
                                const endTimeInHours = endHour + endMinute / 60;
                                const top = (startTimeInHours - 8) * 64;
                                const height =
                                    (endTimeInHours - startTimeInHours) * 64;

                                return (
                                    <div
                                        key={appointment.id}
                                        className={`absolute rounded-md p-2 left-0 right-0 mx-1 ${appointment.color} text-white`}
                                        style={{
                                            top: `${top}px`,
                                            height: `${height}px`,
                                        }}
                                    >
                                        <div className="text-xs font-medium">
                                            {appointment.title}
                                        </div>
                                        <div className="text-xs opacity-80">
                                            {appointment.start} -{' '}
                                            {appointment.end}
                                        </div>
                                    </div>
                                );
                            },
                        )}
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
                        {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map((day, idx) => (
                            <div
                                key={`${day}-${idx}`}
                                className="text-xs font-medium text-gray-500"
                            >
                                {day}
                            </div>
                        ))}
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
                                    className={`h-6 w-6 rounded-full text-xs flex items-center justify-center mx-auto ${isToday(date) ? 'bg-teal-600 text-white' : isSelected(date) ? 'bg-teal-100 text-teal-800' : 'hover:bg-gray-200 text-gray-700'}`}
                                    onClick={() => handleDateSelect(date)}
                                >
                                    {day}
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div>
                    <h2 className="text-sm font-medium text-gray-700 mb-2">
                        Meus Agendamentos
                    </h2>
                    <div className="space-y-2">
                        {appointments.length > 0 ? (
                            appointments.slice(0, 4).map((appt) => (
                                <div
                                    key={appt.id}
                                    className="flex items-center gap-2"
                                >
                                    <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                                    <span className="text-sm text-gray-700 truncate">
                                        {appt.title} (
                                        {new Date(
                                            appt.startAt,
                                        ).toLocaleDateString('pt-BR')}
                                        )
                                    </span>
                                </div>
                            ))
                        ) : (
                            <span className="text-sm text-gray-500">
                                Nenhum agendamento.
                            </span>
                        )}
                        {appointments.length > 4 && (
                            <span className="text-xs text-gray-500">
                                +{appointments.length - 4} mais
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
                                onClick={() => {
                                    const newDate = new Date(selectedDate);
                                    if (view === 'day')
                                        newDate.setDate(newDate.getDate() - 1);
                                    else if (view === 'week')
                                        newDate.setDate(newDate.getDate() - 7);
                                    else
                                        newDate.setMonth(
                                            newDate.getMonth() - 1,
                                        );
                                    setSelectedDate(newDate);
                                }}
                            >
                                <ChevronLeft className="h-4 w-4" />
                            </Button>
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => {
                                    const newDate = new Date(selectedDate);
                                    if (view === 'day')
                                        newDate.setDate(newDate.getDate() + 1);
                                    else if (view === 'week')
                                        newDate.setDate(newDate.getDate() + 7);
                                    else
                                        newDate.setMonth(
                                            newDate.getMonth() + 1,
                                        );
                                    setSelectedDate(newDate);
                                }}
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
                        <Tabs
                            defaultValue={view}
                            onValueChange={(value) => setView(value)}
                        >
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
                />
            )}
        </div>
    );
}
