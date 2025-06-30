'use client';

import React from 'react';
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

type Event = {
    id: string;
    title: string;
    start: string;
    end: string;
    color: string;
};

export default function AppointmentCalendar() {
    // Lógica data
    const currentDate = new Date();
    const [month, setMonth] = React.useState(currentDate.getMonth());
    const [year, setYear] = React.useState(currentDate.getFullYear());
    const [selectedDate, setSelectedDate] = React.useState(currentDate);
    const [view, setView] = React.useState('week');

    // Eventos mockados
    const [events, setEvents] = React.useState<Event[]>([
        {
            id: '1',
            title: 'Serratec',
            start: '09:00',
            end: '10:00',
            color: 'bg-blue-500',
        },
        {
            id: '2',
            title: 'Orange',
            start: '10:00',
            end: '11:00',
            color: 'bg-amber-500',
        },
        {
            id: '3',
            title: 'Biomob',
            start: '12:30',
            end: '13:30',
            color: 'bg-green-500',
        },
        {
            id: '4',
            title: 'PMP',
            start: '14:00',
            end: '15:30',
            color: 'bg-pink-500',
        },
        {
            id: '5',
            title: 'T2M',
            start: '09:30',
            end: '11:30',
            color: 'bg-green-500',
        },
        {
            id: '6',
            title: 'Neki',
            start: '11:00',
            end: '12:00',
            color: 'bg-pink-500',
        },
        {
            id: '7',
            title: 'Orange',
            start: '13:30',
            end: '15:00',
            color: 'bg-amber-500',
        },
        {
            id: '8',
            title: 'Biomob',
            start: '13:00',
            end: '14:30',
            color: 'bg-indigo-500',
        },
        {
            id: '9',
            title: 'Best2Bee',
            start: '14:30',
            end: '15:45',
            color: 'bg-purple-500',
        },
        {
            id: '10',
            title: 'Orange',
            start: '11:00',
            end: '12:30',
            color: 'bg-orange-500',
        },
        {
            id: '11',
            title: 'Brisa',
            start: '13:30',
            end: '15:00',
            color: 'bg-red-500',
        },
        {
            id: '12',
            title: 'Serratec',
            start: '13:00',
            end: '14:00',
            color: 'bg-teal-500',
        },
        {
            id: '13',
            title: 'Serratec',
            start: '15:00',
            end: '16:00',
            color: 'bg-cyan-500',
        },
    ]);

    // Função que transforma dias em mês
    const getDaysInMonth = (month: number, year: number) => {
        return new Date(year, month + 1, 0).getDate();
    };

    // Função para obter o primeiro dia do mês (0 = domingo, 1 = segunda-feira, etc.)
    const getFirstDayOfMonth = (month: number, year: number) => {
        return new Date(year, month, 1).getDay();
    };

    // Gerar dias do calendário para mini calendário
    const generateCalendarDays = () => {
        const daysInMonth = getDaysInMonth(month, year);
        const firstDay = getFirstDayOfMonth(month, year);

        // Ajuste para domingo como primeiro dia da semana
        const firstDayAdjusted = firstDay;

        const days = [];

        // Adiciona espaços vazios para os dias antes do primeiro dia do mês
        for (let i = 0; i < firstDayAdjusted; i++) {
            days.push(null);
        }

        // Adicionar dias do mês
        for (let i = 1; i <= daysInMonth; i++) {
            days.push(i);
        }

        return days;
    };

    // Pega o nome dos mêses
    const getMonthName = (month: number) => {
        const monthNames = [
            'Janeiro',
            'Fevereiro',
            'Março',
            'Abril',
            'Maio',
            'Junho',
            'Julho',
            'Agosto',
            'Setembro',
            'Outubro',
            'Novembro',
            'Dezembro',
        ];
        return monthNames[month];
    };

    // Handle mês
    const previousMonth = () => {
        if (month === 0) {
            setMonth(11);
            setYear(year - 1);
        } else {
            setMonth(month - 1);
        }
    };

    const nextMonth = () => {
        if (month === 11) {
            setMonth(0);
            setYear(year + 1);
        } else {
            setMonth(month + 1);
        }
    };

    // Obter dias da semana para a data selecionada atual
    const getWeekDays = () => {
        const date = new Date(selectedDate);
        const day = date.getDay();
        const diff = date.getDate() - day + (day === 0 ? -6 : 1); // Ajusta quando o dia for domingo

        const monday = new Date(date.setDate(diff));
        const weekDays = [];

        for (let i = 0; i < 7; i++) {
            const nextDay = new Date(monday);
            nextDay.setDate(monday.getDate() + i);
            weekDays.push(nextDay);
        }

        return weekDays;
    };

    // Intervalos de tempo para a visualização diária
    const timeSlots = Array.from({ length: 13 }, (_, i) => {
        const hour = i + 8; // Start from 8 AM
        return hour < 12
            ? `${hour} AM`
            : hour === 12
              ? `${hour} PM`
              : `${hour - 12} PM`;
    });

    // Obter eventos para uma data específica
    const getEventsForDate = (date: Date) => {
        // Lógica mockada, filtrar eventos com base em suas datas.
        // Lógica de demonstração para o Alexandre visualizar.
        return events.filter((_, index) => {
            const day = date.getDay();
            // Distribuir eventos ao longo dos dias
            return index % 7 === day;
        });
    };

    // Formata data
    const formatDate = (date: Date) => {
        return date.toLocaleDateString('pt-BR', {
            month: 'long',
            day: 'numeric',
        });
    };

    // Pega o nome do dia
    const getDayName = (date: Date) => {
        return date
            .toLocaleDateString('pt-BR', { weekday: 'short' })
            .toUpperCase();
    };

    // Confere se o dia é hoje.
    const isToday = (date: Date) => {
        const today = new Date();
        return (
            date.getDate() === today.getDate() &&
            date.getMonth() === today.getMonth() &&
            date.getFullYear() === today.getFullYear()
        );
    };

    // Verifica se uma data está selecionada
    const isSelected = (date: Date) => {
        return (
            date.getDate() === selectedDate.getDate() &&
            date.getMonth() === selectedDate.getMonth() &&
            date.getFullYear() === selectedDate.getFullYear()
        );
    };

    // Handle seleção de data
    const handleDateSelect = (date: Date | null) => {
        if (date) {
            setSelectedDate(date);
        }
    };

    // Vai para hoje
    const goToToday = () => {
        const today = new Date();
        setSelectedDate(today);
        setMonth(today.getMonth());
        setYear(today.getFullYear());
    };

    // Renderia a visualização mensal
    const renderMonthView = () => {
        const daysInMonth = getDaysInMonth(
            selectedDate.getMonth(),
            selectedDate.getFullYear(),
        );
        const firstDay = new Date(
            selectedDate.getFullYear(),
            selectedDate.getMonth(),
            1,
        ).getDay();
        const days = [];

        // Ajusta para domingo como primeiro dia da semana
        const firstDayAdjusted = firstDay === 0 ? 6 : firstDay - 1;

        // Adiciona espaços vazios para os dias antes do primeiro dia do mês
        for (let i = 0; i < firstDayAdjusted; i++) {
            days.push(null);
        }

        // Adicionar dias do mês
        for (let i = 1; i <= daysInMonth; i++) {
            days.push(
                new Date(
                    selectedDate.getFullYear(),
                    selectedDate.getMonth(),
                    i,
                ),
            );
        }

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
                {days.map((day, index) => (
                    <div
                        key={index}
                        className={`min-h-[100px] p-1 border rounded-md ${day ? 'bg-white' : 'bg-gray-50'}`}
                    >
                        {day && (
                            <>
                                <div
                                    className={`text-right text-sm font-medium p-1 rounded-full w-6 h-6 flex items-center justify-center ml-auto ${
                                        isToday(day)
                                            ? 'bg-teal-600 text-white'
                                            : 'text-gray-700'
                                    }`}
                                >
                                    {day.getDate()}
                                </div>
                                <div className="space-y-1 mt-1">
                                    {getEventsForDate(day)
                                        .slice(0, 2)
                                        .map((event) => (
                                            <div
                                                key={event.id}
                                                className={`${event.color} text-white text-xs p-1 rounded truncate`}
                                            >
                                                {event.title}
                                            </div>
                                        ))}
                                    {getEventsForDate(day).length > 2 && (
                                        <div className="text-xs text-gray-500 pl-1">
                                            +{getEventsForDate(day).length - 2}{' '}
                                            more
                                        </div>
                                    )}
                                </div>
                            </>
                        )}
                    </div>
                ))}
            </div>
        );
    };

    // Visualização da semana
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
                                className={`text-sm font-medium rounded-full w-7 h-7 flex items-center justify-center mx-auto mt-1 ${
                                    isToday(date)
                                        ? 'bg-teal-600 text-white'
                                        : isSelected(date)
                                          ? 'bg-teal-100'
                                          : ''
                                }`}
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
                            {getEventsForDate(date).map((event) => {
                                // Calcula posição baseada no tempo.
                                const [startHour, startMinute] = event.start
                                    .split(':')
                                    .map(Number);
                                const [endHour, endMinute] = event.end
                                    .split(':')
                                    .map(Number);

                                const startTime = startHour + startMinute / 60;
                                const endTime = endHour + endMinute / 60;

                                const top = (startTime - 8) * 64; // 16px por quarto de hora, 8 é a hora inicial
                                const height = (endTime - startTime) * 64;

                                return (
                                    <div
                                        key={event.id}
                                        className={`absolute rounded-md p-2 left-0 right-0 mx-1 ${event.color} text-white`}
                                        style={{
                                            top: `${top}px`,
                                            height: `${height}px`,
                                        }}
                                    >
                                        <div className="text-xs font-medium truncate">
                                            {event.title}
                                        </div>
                                        <div className="text-xs opacity-80">
                                            {event.start} - {event.end}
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

    // Visualização do dia.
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
                        {getEventsForDate(selectedDate).map((event) => {
                            // Calcula o tempo baseado na hora
                            const [startHour, startMinute] = event.start
                                .split(':')
                                .map(Number);
                            const [endHour, endMinute] = event.end
                                .split(':')
                                .map(Number);

                            const startTime = startHour + startMinute / 60;
                            const endTime = endHour + endMinute / 60;

                            const top = (startTime - 8) * 64; // 16px por quarto de hora, 8 é a hora inicial
                            const height = (endTime - startTime) * 64;

                            return (
                                <div
                                    key={event.id}
                                    className={`absolute rounded-md p-2 left-0 right-0 mx-1 ${event.color} text-white`}
                                    style={{
                                        top: `${top}px`,
                                        height: `${height}px`,
                                    }}
                                >
                                    <div className="text-xs font-medium">
                                        {event.title}
                                    </div>
                                    <div className="text-xs opacity-80">
                                        {event.start} - {event.end}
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
            {/* Sidebar */}
            <div className="w-64 bg-gray-100 border-r p-4 flex flex-col">
                <div className="flex items-center gap-2 mb-6">
                    <CalendarIcon className="h-6 w-6 text-teal-600" />
                    <h1 className="text-xl font-semibold text-gray-800">
                        Calendário
                    </h1>
                </div>

                <Button className="mb-6 bg-blue-500 hover:bg-blue-600">
                    <Plus className="h-4 w-4 mr-2" /> Agendar
                </Button>

                {/* Mini Calendar */}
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
                            if (day === null) {
                                return (
                                    <div
                                        key={`empty-${index}`}
                                        className="h-6"
                                    ></div>
                                );
                            }

                            const date = new Date(year, month, day);
                            const isCurrentDay = isToday(date);
                            const isSelectedDay = isSelected(date);

                            return (
                                <button
                                    key={`day-${day}`}
                                    className={`h-6 w-6 rounded-full text-xs flex items-center justify-center mx-auto ${
                                        isCurrentDay
                                            ? 'bg-teal-600 text-white'
                                            : isSelectedDay
                                              ? 'bg-teal-100 text-teal-800'
                                              : 'hover:bg-gray-200 text-gray-700'
                                    }`}
                                    onClick={() => handleDateSelect(date)}
                                >
                                    {day}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* My Calendars */}
                <div>
                    <h2 className="text-sm font-medium text-gray-700 mb-2">
                        Meus Calendários
                    </h2>
                    <div className="space-y-2">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                            <span className="text-sm text-gray-700">
                                Serratec
                            </span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-green-500"></div>
                            <span className="text-sm text-gray-700">T2M</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-purple-500"></div>
                            <span className="text-sm text-gray-700">
                                Best2Bee
                            </span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                            <span className="text-sm text-gray-700">
                                Orange
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col">
                {/* Header */}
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
                                    if (view === 'day') {
                                        newDate.setDate(newDate.getDate() - 1);
                                    } else if (view === 'week') {
                                        newDate.setDate(newDate.getDate() - 7);
                                    } else {
                                        newDate.setMonth(
                                            newDate.getMonth() - 1,
                                        );
                                    }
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
                                    if (view === 'day') {
                                        newDate.setDate(newDate.getDate() + 1);
                                    } else if (view === 'week') {
                                        newDate.setDate(newDate.getDate() + 7);
                                    } else {
                                        newDate.setMonth(
                                            newDate.getMonth() + 1,
                                        );
                                    }
                                    setSelectedDate(newDate);
                                }}
                            >
                                <ChevronRight className="h-4 w-4" />
                            </Button>
                        </div>
                        <h2 className="text-lg font-medium text-gray-800">
                            {formatDate(selectedDate)}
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

                {/* Calendar Content */}
                <div className="flex-1 p-4 overflow-auto">
                    <Card className="border border-gray-200 rounded-lg overflow-hidden shadow-sm h-full">
                        {view === 'day' && renderDayView()}
                        {view === 'week' && renderWeekView()}
                        {view === 'month' && renderMonthView()}
                    </Card>
                </div>
            </div>
        </div>
    );
}
