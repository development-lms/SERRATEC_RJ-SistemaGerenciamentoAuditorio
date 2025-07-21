'use client';

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { X } from 'lucide-react';
import { Venue, OpeningHours } from '@/interfaces';

type AppointmentModalProps = {
    isOpen: boolean;
    onClose: () => void;
    venues: Venue[] | any;
    fetchAvailableTimes: (
        venueId: string,
        subVenueId: string | null,
        date: Date,
    ) => Promise<void>;
    availableTimes: string[];
    loadingTimes: boolean;
    userRole: 'COLLABORATOR' | 'MANAGER' | null;
};

export default function AppointmentModal({
    isOpen,
    onClose,
    venues,
    fetchAvailableTimes,
    availableTimes,
    loadingTimes,
    userRole,
}: AppointmentModalProps) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [selectedVenueId, setSelectedVenueId] = useState('');
    const [selectedSubVenueId, setSelectedSubVenueId] = useState('');
    const [currentVenue, setCurrentVenue] = useState<Venue | null>(null);
    const [isFullVenue, setIsFullVenue] = useState(true);
    const [startTime, setStartTime] = useState('');
    const [endTime, setEndTime] = useState('');
    const [selectedDate, setSelectedDate] = useState<Date>(new Date());
    const [selectedPeriod, setSelectedPeriod] = useState<
        'MORNING' | 'AFTERNOON' | 'FULL_TIME' | ''
    >('');

    useEffect(() => {
        if (isOpen) {
            setTitle('');
            setDescription('');
            setSelectedVenueId('');
            setSelectedSubVenueId('');
            setCurrentVenue(null);
            setIsFullVenue(true);
            setStartTime('');
            setEndTime('');
            setSelectedDate(new Date());
            setSelectedPeriod('');
        }
    }, [isOpen]);

    useEffect(() => {
        if (!Array.isArray(venues)) {
            setCurrentVenue(null);
            return;
        }
        const venue = venues.find((v: Venue) => v.venueId === selectedVenueId);
        setCurrentVenue(venue || null);
        setSelectedSubVenueId('');
        if (venue && selectedDate) {
            if (venue.venueType === 'AUDITORIUM') {
                fetchAvailableTimes(venue.venueId, null, selectedDate);
            } else if (!venue.divisible || (venue.divisible && isFullVenue)) {
                fetchAvailableTimes(venue.venueId, null, selectedDate);
            }
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selectedVenueId, venues, selectedDate, isFullVenue]);

    useEffect(() => {
        if (
            currentVenue &&
            currentVenue.divisible &&
            !isFullVenue &&
            selectedSubVenueId &&
            selectedDate
        ) {
            fetchAvailableTimes(
                currentVenue.venueId,
                selectedSubVenueId,
                selectedDate,
            );
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selectedSubVenueId, currentVenue, selectedDate, isFullVenue]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        console.log('--- INICIANDO DEBUG DO SUBMIT ---');
        console.log('1. Data Selecionada (Objeto Date):', selectedDate);
        console.log('2. Período Selecionado:', selectedPeriod);
        console.log('3. Venue Atual (Verificar openingHours):', currentVenue);

        if (!currentVenue) {
            toast.error('Por favor, selecione um espaço.');
            return;
        }

        let startDateTime: Date;
        let endDateTime: Date;
        let bookingPeriod: 'MORNING' | 'AFTERNOON' | 'FULL_TIME' | '' = '';

        if (currentVenue.venueType === 'AUDITORIUM') {
            if (!selectedPeriod) {
                toast.error('Por favor, selecione um período.');
                return;
            }

            const periodStartHours = {
                MORNING: 8,
                AFTERNOON: 14,
                FULL_TIME: 8,
            };

            const startHour = periodStartHours[selectedPeriod];
            console.log(
                '4. Hora de início canônica para o período:',
                startHour,
            );

            startDateTime = new Date(selectedDate);
            startDateTime.setHours(startHour, 0, 0, 0);

            const durationInHours = selectedPeriod === 'FULL_TIME' ? 8 : 4;
            endDateTime = new Date(startDateTime);
            endDateTime.setHours(endDateTime.getHours() + durationInHours);

            console.log(
                '5. startDateTime (Antes do ISOString):',
                startDateTime,
            );
            console.log('6. endDateTime (Antes do ISOString):', endDateTime);

            bookingPeriod = selectedPeriod;
        } else {
            if (!startTime || !endTime) {
                toast.error(
                    'Por favor, selecione os horários de início e fim.',
                );
                return;
            }
            if (
                new Date(`1970-01-01T${endTime}`) <=
                new Date(`1970-01-01T${startTime}`)
            ) {
                toast.error(
                    'O horário de término deve ser posterior ao horário de início.',
                );
                return;
            }
            startDateTime = new Date(selectedDate);
            startDateTime.setHours(
                parseInt(startTime.split(':')[0]),
                parseInt(startTime.split(':')[1]),
                0,
                0,
            );

            endDateTime = new Date(selectedDate);
            endDateTime.setHours(
                parseInt(endTime.split(':')[0]),
                parseInt(endTime.split(':')[1]),
                0,
                0,
            );
        }

        const newAppointmentPayload: any = {
            name: title,
            description: description || title,
            startAt: startDateTime.toISOString(),
            endAt: endDateTime.toISOString(),
            venueId: currentVenue.venueId,
        };

        if (currentVenue.divisible && !isFullVenue && selectedSubVenueId) {
            newAppointmentPayload.subVenueId = selectedSubVenueId;
        }

        if (currentVenue.venueType === 'AUDITORIUM') {
            newAppointmentPayload.bookingPeriod = bookingPeriod;
        }

        console.log(
            '7. PAYLOAD FINAL ENVIADO PARA API:',
            newAppointmentPayload,
        );

        let endpoint = '';
        if (userRole === 'COLLABORATOR') {
            endpoint = 'http://localhost:8080/collaborator/scheduling';
        } else if (userRole === 'MANAGER') {
            endpoint = 'http://localhost:8080/manager/scheduling';
        } else {
            toast.error(
                'Role de usuário desconhecida. Não é possível agendar.',
            );
            return;
        }

        try {
            await axios.post(endpoint, newAppointmentPayload);
            toast.success('Solicitação de agendamento enviada com sucesso!');
            onClose();
        } catch (error: any) {
            console.error(
                'Erro ao criar agendamento:',
                error.response?.data || error.message,
            );
            toast.error(
                `Erro ao enviar a solicitação: ${error.response?.data?.message || 'Verifique os dados e tente novamente.'}`,
            );
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-30 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-8 max-w-md w-full max-h-[90vh] overflow-y-auto">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold">Novo Agendamento</h2>
                    <button onClick={onClose}>
                        <X className="h-6 w-6" />
                    </button>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label
                            htmlFor="title"
                            className="block text-sm font-medium text-gray-700"
                        >
                            Título
                        </label>
                        <input
                            type="text"
                            id="title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <label
                            htmlFor="description"
                            className="block text-sm font-medium text-gray-700"
                        >
                            Descrição
                        </label>
                        <textarea
                            id="description"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            rows={3}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
                        ></textarea>
                    </div>
                    <div className="mb-4">
                        <label
                            htmlFor="date"
                            className="block text-sm font-medium text-gray-700"
                        >
                            Data do Agendamento
                        </label>
                        <input
                            type="date"
                            id="date"
                            value={selectedDate.toISOString().split('T')[0]}
                            onChange={(e) =>
                                setSelectedDate(
                                    new Date(`${e.target.value}T00:00:00`),
                                )
                            }
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <label
                            htmlFor="venue"
                            className="block text-sm font-medium text-gray-700"
                        >
                            Espaços
                        </label>
                        <select
                            id="venue"
                            value={selectedVenueId}
                            onChange={(e) => setSelectedVenueId(e.target.value)}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
                            required
                        >
                            <option value="">Selecione um espaço</option>
                            {Array.isArray(venues) &&
                                venues.map((venue: Venue) => (
                                    <option
                                        key={venue.venueId}
                                        value={venue.venueId}
                                    >
                                        {venue.name} ({venue.venueType})
                                    </option>
                                ))}
                        </select>
                    </div>
                    {currentVenue &&
                        currentVenue.venueType === 'AUDITORIUM' &&
                        currentVenue.divisible && (
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700">
                                    Uso do Auditório
                                </label>
                                <div className="mt-1 flex gap-4">
                                    <label className="inline-flex items-center">
                                        <input
                                            type="radio"
                                            className="form-radio"
                                            name="auditoriumUse"
                                            value="full"
                                            checked={isFullVenue}
                                            onChange={() => {
                                                setIsFullVenue(true);
                                                setSelectedSubVenueId('');
                                            }}
                                        />
                                        <span className="ml-2">
                                            Auditório Completo
                                        </span>
                                    </label>
                                    <label className="inline-flex items-center">
                                        <input
                                            type="radio"
                                            className="form-radio"
                                            name="auditoriumUse"
                                            value="part"
                                            checked={!isFullVenue}
                                            onChange={() =>
                                                setIsFullVenue(false)
                                            }
                                        />
                                        <span className="ml-2">
                                            Parte do Auditório
                                        </span>
                                    </label>
                                </div>
                            </div>
                        )}
                    {currentVenue &&
                        currentVenue.venueType === 'AUDITORIUM' &&
                        currentVenue.divisible &&
                        !isFullVenue && (
                            <div className="mb-4">
                                <label
                                    htmlFor="subVenue"
                                    className="block text-sm font-medium text-gray-700"
                                >
                                    Selecione a Parte (Sub-local)
                                </label>
                                <select
                                    id="subVenue"
                                    value={selectedSubVenueId}
                                    onChange={(e) =>
                                        setSelectedSubVenueId(e.target.value)
                                    }
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
                                    required={!isFullVenue}
                                >
                                    <option value="">
                                        Selecione uma parte
                                    </option>
                                    {currentVenue.subVenues &&
                                        Array.isArray(currentVenue.subVenues) &&
                                        currentVenue.subVenues.map(
                                            (subVenue) => (
                                                <option
                                                    key={subVenue.id}
                                                    value={subVenue.id}
                                                >
                                                    {subVenue.name}
                                                </option>
                                            ),
                                        )}
                                </select>
                            </div>
                        )}
                    {currentVenue && currentVenue.venueType === 'AUDITORIUM' ? (
                        <div className="mb-4">
                            <label className="block text-sm font-medium text-gray-700">
                                Período do Evento
                            </label>
                            <div className="mt-2 flex flex-col gap-2 rounded-md border p-3">
                                {['MORNING', 'AFTERNOON', 'FULL_TIME'].map(
                                    (period) => (
                                        <label
                                            key={period}
                                            className="inline-flex items-center cursor-pointer"
                                        >
                                            <input
                                                type="radio"
                                                className="form-radio h-4 w-4 text-blue-600"
                                                name="eventPeriod"
                                                value={period}
                                                checked={
                                                    selectedPeriod === period
                                                }
                                                onChange={(e) =>
                                                    setSelectedPeriod(
                                                        e.target.value as any,
                                                    )
                                                }
                                                required
                                            />
                                            <span className="ml-3 text-sm">
                                                {period === 'MORNING' &&
                                                    'Manhã (4 horas)'}
                                                {period === 'AFTERNOON' &&
                                                    'Tarde (4 horas)'}
                                                {period === 'FULL_TIME' &&
                                                    'Período Integral (8 horas)'}
                                            </span>
                                        </label>
                                    ),
                                )}
                            </div>
                        </div>
                    ) : (
                        <>
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700">
                                    Horários Disponíveis para{' '}
                                    {selectedDate.toLocaleDateString('pt-BR')}
                                </label>
                                {loadingTimes ? (
                                    <p className="text-gray-500 mt-2">
                                        Carregando horários...
                                    </p>
                                ) : availableTimes.length > 0 ? (
                                    <div className="grid grid-cols-3 gap-2 mt-2 max-h-40 overflow-y-auto border p-2 rounded-md">
                                        {availableTimes.map((time) => (
                                            <span
                                                key={time}
                                                className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 cursor-pointer hover:bg-blue-200"
                                                onClick={() => {
                                                    setStartTime(time);
                                                    const [h, m] = time
                                                        .split(':')
                                                        .map(Number);
                                                    const newM = m + 30;
                                                    const newH =
                                                        h +
                                                        Math.floor(newM / 60);
                                                    setEndTime(
                                                        `${String(newH % 24).padStart(2, '0')}:${String(newM % 60).padStart(2, '0')}`,
                                                    );
                                                }}
                                            >
                                                {time}
                                            </span>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-gray-500 mt-2">
                                        Nenhum horário disponível para a seleção
                                        atual.
                                    </p>
                                )}
                            </div>
                            <div className="grid grid-cols-2 gap-4 mb-4">
                                <div>
                                    <label
                                        htmlFor="startTime"
                                        className="block text-sm font-medium text-gray-700"
                                    >
                                        Início
                                    </label>
                                    <input
                                        type="time"
                                        id="startTime"
                                        value={startTime}
                                        onChange={(e) =>
                                            setStartTime(e.target.value)
                                        }
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
                                        required
                                    />
                                </div>
                                <div>
                                    <label
                                        htmlFor="endTime"
                                        className="block text-sm font-medium text-gray-700"
                                    >
                                        Fim
                                    </label>
                                    <input
                                        type="time"
                                        id="endTime"
                                        value={endTime}
                                        onChange={(e) =>
                                            setEndTime(e.target.value)
                                        }
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
                                        required
                                    />
                                </div>
                            </div>
                        </>
                    )}
                    <div className="flex justify-end pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="mr-2 inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                        >
                            Solicitar Agendamento
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
