'use client';

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { X } from 'lucide-react';

type Space = {
    id: string;
    name: string;
};

type Equipment = {
    id: string;
    name: string;
};

type AppointmentModalProps = {
    isOpen: boolean;
    onClose: () => void;
    selectedDate: Date;
};

export default function AppointmentModal({
    isOpen,
    onClose,
    selectedDate,
}: AppointmentModalProps) {
    const [title, setTitle] = useState('');
    const [spaces, setSpaces] = useState<Space[]>([]);
    const [equipments, setEquipments] = useState<Equipment[]>([]);
    const [selectedSpace, setSelectedSpace] = useState('');
    const [selectedEquipment, setSelectedEquipment] = useState('');
    const [startTime, setStartTime] = useState('');
    const [endTime, setEndTime] = useState('');

    useEffect(() => {
        if (isOpen) {
            const fetchData = async () => {
                try {
                    const [spacesRes, equipmentsRes] = await Promise.all([
                        axios.get('/api/spaces'),
                        axios.get('/api/equipments'),
                    ]);
                    setSpaces(spacesRes.data);
                    setEquipments(equipmentsRes.data);
                } catch (error) {
                    console.error('Erro ao buscar dados:', error);
                    toast.error('Erro ao carregar os dados para agendamento.');
                }
            };
            fetchData();
        }
    }, [isOpen]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const newAppointment = {
            title,
            spaceId: selectedSpace,
            equipmentId: selectedEquipment,
            date: selectedDate.toISOString().split('T')[0],
            startTime,
            endTime,
        };

        try {
            await axios.post('/api/appointments', newAppointment);
            toast.success('Solicitação de agendamento enviada com sucesso!');
            onClose();
        } catch (error) {
            console.error('Erro ao criar agendamento:', error);
            toast.error('Erro ao enviar a solicitação.');
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-30 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-8 max-w-md w-full">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold">Novo Agendamento</h2>
                    <button onClick={onClose}>
                        <X className="h-6 w-6" />
                    </button>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700">
                            Título
                        </label>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700">
                            Espaço
                        </label>
                        <select
                            value={selectedSpace}
                            onChange={(e) => setSelectedSpace(e.target.value)}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                            required
                        >
                            <option value="">Selecione um espaço</option>
                            {spaces.map((space) => (
                                <option key={space.id} value={space.id}>
                                    {space.name}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700">
                            Equipamento
                        </label>
                        <select
                            value={selectedEquipment}
                            onChange={(e) =>
                                setSelectedEquipment(e.target.value)
                            }
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                        >
                            <option value="">Nenhum equipamento</option>
                            {equipments.map((equipment) => (
                                <option key={equipment.id} value={equipment.id}>
                                    {equipment.name}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">
                                Início
                            </label>
                            <input
                                type="time"
                                value={startTime}
                                onChange={(e) => setStartTime(e.target.value)}
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">
                                Fim
                            </label>
                            <input
                                type="time"
                                value={endTime}
                                onChange={(e) => setEndTime(e.target.value)}
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                                required
                            />
                        </div>
                    </div>
                    <div className="flex justify-end">
                        <button
                            type="button"
                            onClick={onClose}
                            className="mr-2 inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                        >
                            Solicitar Agendamento
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
