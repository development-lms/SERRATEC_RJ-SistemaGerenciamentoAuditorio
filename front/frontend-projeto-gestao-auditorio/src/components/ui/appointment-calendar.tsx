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

    const userRoleNormalized: 'COLLABORATOR' | 'MANAGER' | null = hasRole('ROLE_COLLABORATOR')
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
                const response = await axios.get<VenueApiResponse>('http://localhost:8080/venue');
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
                const response = await axios.get<Appointment[]>(baseUrl); 
                setAppointments(response.data);
            } catch (error) {
                console.error('Erro ao buscar agendamentos:', error);
            }
        };
        fetchAppointments();
    }, [month, year, view, user, userRoleNormalized, token]);
    
    const fetchAvailableTimes = useCallback(async (venueId: string, subVenueId: string | null, date: Date) => {
        setLoadingAvailableTimes(true);
        setAvailableTimes([]);

        const selectedVenue = venues.find(v => v.venueId === venueId);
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
            const dayOfWeek = date.toLocaleDateString('en-US', { weekday: 'long' }).toUpperCase();
            
            let effectiveOpeningTime = selectedVenue.openingTime || '00:00:00';
            let effectiveClosingTime = selectedVenue.closingTime || '23:59:59';
            
            if (selectedVenue.divisible && subVenueId) {
                const selectedSubVenue = selectedVenue.subVenues?.find(sv => sv.id === subVenueId);
                if (selectedSubVenue) {
                    effectiveOpeningTime = selectedSubVenue.openingTime;
                    effectiveClosingTime = selectedSubVenue.closingTime;
                }
            }
            
            const daySpecificHours = selectedVenue.openingHours?.find(oh => oh.dayOfWeek === dayOfWeek);
            if (daySpecificHours) {
                effectiveOpeningTime = daySpecificHours.openingTime;
                effectiveClosingTime = daySpecificHours.closingTime;
            }

            const times = [];
            const [openH, openM] = effectiveOpeningTime.split(':').map(Number);
            const [closeH, closeM] = effectiveClosingTime.split(':').map(Number);
            let currentHour = openH;
            let currentMinute = openM;
            const now = new Date();
            const isTodaySelected = date.toDateString() === now.toDateString();

            while (currentHour < closeH || (currentHour === closeH && currentMinute < closeM)) {
                const slotDateTime = new Date(date);
                slotDateTime.setHours(currentHour, currentMinute, 0, 0);

                if (isTodaySelected && slotDateTime.getTime() <= now.getTime()) {
                    currentMinute += 30;
                    if (currentMinute >= 60) {
                        currentHour += 1;
                        currentMinute -= 60;
                    }
                    continue;
                }
                
                const timeSlotStart = slotDateTime.getTime();
                const timeSlotEnd = new Date(slotDateTime.getTime() + 30 * 60000).getTime();
                
                const isBooked = Array.isArray(appointments) && appointments.some(appointment => {
                    const existingStart = new Date(appointment.startAt).getTime();
                    const existingEnd = new Date(appointment.endAt).getTime();
                    return (timeSlotStart < existingEnd && timeSlotEnd > existingStart);
                });

                if (!isBooked) {
                    times.push(`${String(currentHour).padStart(2, '0')}:${String(currentMinute).padStart(2, '0')}`);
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
    }, [venues, appointments]);

    const getDaysInMonth = (month: number, year: number) => new Date(year, month + 1, 0).getDate();
    const getFirstDayOfMonth = (month: number, year: number) => new Date(year, month, 1).getDay();
    const generateCalendarDays = () => {
        const daysInMonth = getDaysInMonth(month, year);
        const firstDay = getFirstDayOfMonth(month, year);
        const days = [];
        for (let i = 0; i < firstDay; i++) days.push(null);
        for (let i = 1; i <= daysInMonth; i++) days.push(i);
        return days;
    };
    const getMonthName = (month: number) => new Date(year, month).toLocaleString('pt-BR', { month: 'long' });
    const previousMonth = () => {
        const newDate = new Date(year, month - 1);
        setMonth(newDate.getMonth());
        setYear(newDate.getFullYear());
    };
    const nextMonth = () => {
        const newDate = new Date(year, month + 1);
        setMonth(newDate.getMonth());
        setYear(newDate.getFullYear());
    };
    const getWeekDays = () => {
        const startOfWeek = new Date(selectedDate);
        startOfWeek.setDate(startOfWeek.getDate() - startOfWeek.getDay());
        return Array.from({ length: 7 }, (_, i) => {
            const day = new Date(startOfWeek);
            day.setDate(day.getDate() + i);
            return day;
        });
    };
    const timeSlots = Array.from({ length: (21 - 8) * 2 }, (_, i) => {
        const totalMinutes = (8 * 60) + (i * 30);
        return `${String(Math.floor(totalMinutes / 60)).padStart(2, '0')}:${String(totalMinutes % 60).padStart(2, '0')}`;
    });
    const getAppointmentsForDate = (date: Date) => {
        return (Array.isArray(appointments) ? appointments : [])
            .filter(appt => new Date(appt.startAt).toDateString() === date.toDateString())
            .map(appt => ({
                id: appt.id,
                title: appt.title,
                start: new Date(appt.startAt).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
                end: new Date(appt.endAt).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
                color: 'bg-blue-500',
            }));
    };
    const formatDateHeader = (date: Date) => date.toLocaleDateString('pt-BR', { month: 'long', day: 'numeric', year: 'numeric' });
    const getDayName = (date: Date) => date.toLocaleDateString('pt-BR', { weekday: 'short' });
    const isToday = (date: Date) => date.toDateString() === new Date().toDateString();
    const isSelected = (date: Date) => date.toDateString() === selectedDate.toDateString();
    const handleDateSelect = (day: number) => setSelectedDate(new Date(year, month, day));
    const goToToday = () => { 
        const today = new Date(); 
        setSelectedDate(today); 
        setMonth(today.getMonth()); 
        setYear(today.getFullYear()); 
    };
    
    const renderMonthView = () => { return <div>Visualização de Mês Indisponível</div>; };
    const renderWeekView = () => { return <div>Visualização de Semana Indisponível</div>; };
    const renderDayView = () => { return <div>Visualização de Dia Indisponível</div>; };

    return (
        <div className="flex h-screen bg-gray-50">
            <div className="w-64 bg-gray-100 border-r p-4 flex flex-col">
                <div className="flex items-center gap-2 mb-6">
                    <CalendarIcon className="h-6 w-6 text-teal-600" />
                    <h1 className="text-xl font-semibold text-gray-800">Calendário</h1>
                </div>

                <Button className="mb-6 bg-blue-500 hover:bg-blue-600" onClick={() => setIsAppointmentModalOpen(true)}>
                    <Plus className="h-4 w-4 mr-2" /> Agendar
                </Button>

                <div className="mb-6">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-sm font-medium text-gray-700">{getMonthName(month)} {year}</h2>
                        <div className="flex items-center gap-1">
                            <Button variant="ghost" size="icon" onClick={previousMonth} className="h-6 w-6"><ChevronLeft className="h-4 w-4" /></Button>
                            <Button variant="ghost" size="icon" onClick={nextMonth} className="h-6 w-6"><ChevronRight className="h-4 w-4" /></Button>
                        </div>
                    </div>
                    <div className="grid grid-cols-7 gap-1 text-center">
                        {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map((day, idx) => (<div key={`${day}-${idx}`} className="text-xs font-medium text-gray-500">{day}</div>))}
                        {generateCalendarDays().map((day, index) => {
                            if (day === null) return (<div key={`empty-${index}`} className="h-6"></div>);
                            const date = new Date(year, month, day);
                            const isCurrentDay = isToday(date);
                            const isSelectedDay = isSelected(date);
                            return (
                                <button key={`day-${day}`}
                                    className={`h-6 w-6 rounded-full text-xs flex items-center justify-center mx-auto ${isCurrentDay ? 'bg-teal-600 text-white' : isSelectedDay ? 'bg-teal-100 text-teal-800' : 'hover:bg-gray-200 text-gray-700'}`}
                                    onClick={() => handleDateSelect(day)}>
                                    {day}
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div>
                    <h2 className="text-sm font-medium text-gray-700 mb-2">Meus Agendamentos</h2>
                    <div className="space-y-2">
                        {appointments.length > 0 ? (
                            appointments.slice(0, 4).map((appt) => (
                                <div key={appt.id} className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                                    <span className="text-sm text-gray-700 truncate">{appt.title} ({new Date(appt.startAt).toLocaleDateString('pt-BR')})</span>
                                </div>
                            ))
                        ) : (<span className="text-sm text-gray-500">Nenhum agendamento.</span>)}
                        {appointments.length > 4 && (<span className="text-xs text-gray-500">+{appointments.length - 4} mais</span>)}
                    </div>
                </div>
            </div>

            <div className="flex-1 flex flex-col">
                <div className="bg-white border-b p-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Button variant="outline" onClick={goToToday}>Hoje</Button>
                        <div className="flex items-center gap-1">
                            <Button variant="ghost" size="icon" onClick={() => setSelectedDate(new Date(selectedDate.setDate(selectedDate.getDate() - (view === 'week' ? 7 : 1))))}><ChevronLeft className="h-4 w-4" /></Button>
                            <Button variant="ghost" size="icon" onClick={() => setSelectedDate(new Date(selectedDate.setDate(selectedDate.getDate() + (view === 'week' ? 7 : 1))))}><ChevronRight className="h-4 w-4" /></Button>
                        </div>
                        <h2 className="text-lg font-medium text-gray-800">{formatDateHeader(selectedDate)}</h2>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="relative">
                            <Search className="h-4 w-4 absolute left-2.5 top-2.5 text-gray-500" />
                            <Input placeholder="Pesquisar" className="pl-9 w-64 bg-gray-100 border-gray-200" />
                        </div>
                        <Button variant="ghost" size="icon"><Settings className="h-5 w-5 text-gray-700" /></Button>
                        <Tabs defaultValue={view} onValueChange={(value) => setView(value)}>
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