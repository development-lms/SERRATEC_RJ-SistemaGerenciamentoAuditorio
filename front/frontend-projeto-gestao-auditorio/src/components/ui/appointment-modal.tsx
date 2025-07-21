'use client';

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuth } from '@/contexts/AuthContext';
import { Venue } from '@/interfaces';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
    DialogDescription,
} from '@/components/ui/dialog';

type AppointmentModalProps = {
    isOpen: boolean;
    onClose: () => void;
    venues: Venue[];
    fetchAvailableTimes: (venueId: string, subVenueId: string | null, date: Date) => Promise<void>;
    availableTimes: string[];
    loadingTimes: boolean;
    userRole: 'COLLABORATOR' | 'MANAGER' | null;
    onAppointmentCreated: () => void;
};

export default function AppointmentModal({
    isOpen,
    onClose,
    venues,
    userRole,
    onAppointmentCreated,
}: AppointmentModalProps) {
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [selectedVenueId, setSelectedVenueId] = useState('');
    const [date, setDate] = useState('');
    const [startTime, setStartTime] = useState('');
    const [endTime, setEndTime] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    
    useEffect(() => {
        if (isOpen) {
            setName('');
            setDescription('');
            setSelectedVenueId('');
            setDate('');
            setStartTime('');
            setEndTime('');
        }
    }, [isOpen]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!date || !startTime || !endTime || !selectedVenueId || !name) {
            toast.error('Por favor, preencha todos os campos obrigatórios.');
            return;
        }

        setIsSubmitting(true);

        const startAtLocal = `${date}T${startTime}:00`;
        const endAtLocal = `${date}T${endTime}:00`;

        const payload = {
            name,
            description,
            venueId: selectedVenueId,
            startAt: startAtLocal,
            endAt: endAtLocal,
        };

        try {
            let endpoint = '';
            if (userRole === 'MANAGER') endpoint = 'http://localhost:8080/manager/scheduling';
            else if (userRole === 'COLLABORATOR') endpoint = 'http://localhost:8080/collaborator/scheduling';
            else {
                toast.error("Você não tem permissão para criar agendamentos.");
                setIsSubmitting(false);
                return;
            }

            await axios.post(endpoint, payload);
            toast.success('Solicitação de agendamento enviada com sucesso!');
            
            onAppointmentCreated();
            onClose();
        } catch (error: any) {
            console.error('Erro ao criar agendamento:', error.response?.data || error.message);
            toast.error(`Erro: ${error.response?.data?.message || 'Verifique os dados e tente novamente.'}`);
        } finally {
            setIsSubmitting(false);
        }
    };

    if (!isOpen) return null;

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Novo Agendamento</DialogTitle>
                    <DialogDescription>Preencha os detalhes abaixo para solicitar um novo agendamento.</DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit}>
                    <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="name" className="text-right">Título*</Label>
                            <Input id="name" value={name} onChange={(e) => setName(e.target.value)} className="col-span-3" required />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="description" className="text-right">Descrição</Label>
                            <Textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} className="col-span-3" />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="venue" className="text-right">Espaço*</Label>
                            <Select onValueChange={setSelectedVenueId} value={selectedVenueId}>
                                <SelectTrigger className="col-span-3">
                                    <SelectValue placeholder="Selecione um espaço" />
                                </SelectTrigger>
                                <SelectContent>
                                    {venues.map((venue: Venue) => (
                                        <SelectItem key={venue.venueId} value={venue.venueId}>{venue.name}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="date" className="text-right">Data*</Label>
                            <Input id="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} className="col-span-3" required />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="startTime" className="text-right">Início*</Label>
                            <Input id="startTime" type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} className="col-span-3" required />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="endTime" className="text-right">Fim*</Label>
                            <Input id="endTime" type="time" value={endTime} onChange={(e) => setEndTime(e.target.value)} className="col-span-3" required />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={onClose}>Cancelar</Button>
                        <Button type="submit" disabled={isSubmitting}>
                            {isSubmitting ? 'Salvando...' : 'Solicitar Agendamento'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}