'use client';

import type React from 'react';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Eye, EyeOff, Upload } from 'lucide-react';

interface RegistrationFormData {
    username: string;
    email: string;
    password: string;
    cpf: string;
    photoUrl: string;
    phoneNumber: string;
    rgNumber: string;
    companyId: string;
}

export function RegistrationForm() {
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState<RegistrationFormData>({
        username: '',
        email: '',
        password: '',
        cpf: '',
        photoUrl: '',
        phoneNumber: '',
        rgNumber: '',
        companyId: '',
    });

    const handleInputChange = (
        field: keyof RegistrationFormData,
        value: string,
    ) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const formatCPF = (value: string) => {
        const numbers = value.replace(/\D/g, '');
        return numbers.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
    };

    const formatPhone = (value: string) => {
        const numbers = value.replace(/\D/g, '');
        if (numbers.length <= 10) {
            return numbers.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
        }
        return numbers.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
    };

    const formatRG = (value: string) => {
        const numbers = value.replace(/\D/g, '');
        return numbers.replace(/(\d{2})(\d{3})(\d{3})(\d{1})/, '$1.$2.$3-$4');
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Enviado:', formData);
    };

    return (
        <Card className="w-full">
            <CardHeader className="text-center">
                <CardTitle className="text-2xl font-bold">
                    Cadastro de Funcionário
                </CardTitle>
                <CardDescription>
                    Preencha os dados para solicitar acesso ao sistema
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Username */}
                    <div className="space-y-2">
                        <Label htmlFor="username">Nome de Usuário *</Label>
                        <Input
                            id="username"
                            type="text"
                            placeholder="Digite seu nome de usuário"
                            value={formData.username}
                            onChange={(e) =>
                                handleInputChange('username', e.target.value)
                            }
                            required
                        />
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                        <Label htmlFor="email">E-mail *</Label>
                        <Input
                            id="email"
                            type="email"
                            placeholder="Digite seu e-mail"
                            value={formData.email}
                            onChange={(e) =>
                                handleInputChange('email', e.target.value)
                            }
                            required
                        />
                    </div>

                    {/* Password */}
                    <div className="space-y-2">
                        <Label htmlFor="password">Senha *</Label>
                        <div className="relative">
                            <Input
                                id="password"
                                type={showPassword ? 'text' : 'password'}
                                placeholder="Digite sua senha"
                                value={formData.password}
                                onChange={(e) =>
                                    handleInputChange(
                                        'password',
                                        e.target.value,
                                    )
                                }
                                required
                            />
                            <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? (
                                    <EyeOff className="h-4 w-4" />
                                ) : (
                                    <Eye className="h-4 w-4" />
                                )}
                            </Button>
                        </div>
                    </div>

                    {/* CPF */}
                    <div className="space-y-2">
                        <Label htmlFor="cpf">CPF *</Label>
                        <Input
                            id="cpf"
                            type="text"
                            placeholder="000.000.000-00"
                            value={formData.cpf}
                            onChange={(e) => {
                                const formatted = formatCPF(e.target.value);
                                if (formatted.length <= 14) {
                                    handleInputChange('cpf', formatted);
                                }
                            }}
                            maxLength={14}
                            required
                        />
                    </div>

                    {/* RG */}
                    <div className="space-y-2">
                        <Label htmlFor="rgNumber">RG *</Label>
                        <Input
                            id="rgNumber"
                            type="text"
                            placeholder="00.000.000-0"
                            value={formData.rgNumber}
                            onChange={(e) => {
                                const formatted = formatRG(e.target.value);
                                if (formatted.length <= 12) {
                                    handleInputChange('rgNumber', formatted);
                                }
                            }}
                            maxLength={12}
                            required
                        />
                    </div>

                    {/* Phone */}
                    <div className="space-y-2">
                        <Label htmlFor="phoneNumber">Telefone *</Label>
                        <Input
                            id="phoneNumber"
                            type="text"
                            placeholder="(00) 00000-0000"
                            value={formData.phoneNumber}
                            onChange={(e) => {
                                const formatted = formatPhone(e.target.value);
                                if (formatted.length <= 15) {
                                    handleInputChange('phoneNumber', formatted);
                                }
                            }}
                            maxLength={15}
                            required
                        />
                    </div>

                    {/* Company Selection */}
                    <div className="space-y-2">
                        <Label htmlFor="companyId">Empresa *</Label>
                        <Select
                            onValueChange={(value) =>
                                handleInputChange('companyId', value)
                            }
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Selecione sua empresa" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="company-1">
                                    Empresa A
                                </SelectItem>
                                <SelectItem value="company-2">
                                    Empresa B
                                </SelectItem>
                                <SelectItem value="company-3">
                                    Empresa C
                                </SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    {/* Photo URL */}
                    <div className="space-y-2">
                        <Label htmlFor="photoUrl">URL da Foto (opcional)</Label>
                        <div className="flex gap-2">
                            <Input
                                id="photoUrl"
                                type="url"
                                placeholder="https://exemplo.com/foto.jpg"
                                value={formData.photoUrl}
                                onChange={(e) =>
                                    handleInputChange(
                                        'photoUrl',
                                        e.target.value,
                                    )
                                }
                            />
                            <Button type="button" variant="outline" size="icon">
                                <Upload className="h-4 w-4" />
                            </Button>
                        </div>
                        <p className="text-xs text-muted-foreground">
                            Insira a URL de uma foto ou clique no ícone para
                            fazer upload
                        </p>
                    </div>

                    {/* Submit Button */}
                    <Button
                        type="submit"
                        className="w-full bg-verde-t2m hover:bg-verde-t2m/90"
                    >
                        Enviar Solicitação
                    </Button>

                    {/* Login Link */}
                    <div className="text-center text-sm">
                        <span className="text-muted-foreground">
                            Já possui uma conta?{' '}
                        </span>
                        <a
                            href="/login"
                            className="text-verde-t2m hover:underline font-medium"
                        >
                            Fazer login
                        </a>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}
