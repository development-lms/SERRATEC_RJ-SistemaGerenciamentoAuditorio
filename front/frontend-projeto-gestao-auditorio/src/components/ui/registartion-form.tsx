'use client';

import type React from 'react';
import { useState, useEffect } from 'react';
import axios from 'axios';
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
import { Eye, EyeOff } from 'lucide-react';

interface Company {
    companyId: string;
    name: string;
}

interface RegistrationFormData {
    username: string;
    email: string;
    password:string;
    cpf: string;
    phoneNumber: string;
    rgNumber: string;
    companyId: string;
}

export function RegistrationForm() {
    const [showPassword, setShowPassword] = useState(false);
    const [companies, setCompanies] = useState<Company[]>([]);
    const [formData, setFormData] = useState<RegistrationFormData>({
        username: '',
        email: '',
        password: '',
        cpf: '',
        phoneNumber: '',
        rgNumber: '',
        companyId: '',
    });

    useEffect(() => {
        const fetchCompanies = async () => {
            try {
                const response = await axios.get('http://localhost:8080/companies');
                const data = response.data;
                
                if (data && Array.isArray(data.content)) {
                    setCompanies(data.content);
                }
            } catch (error) {
                console.error('Erro ao buscar empresas:', error);
            }
        };

        fetchCompanies();
    }, []);

    const handleInputChange = (
        field: keyof RegistrationFormData,
        value: string,
    ) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const formatCPF = (value: string) => {
        return value
            .replace(/\D/g, '')
            .replace(/(\d{3})(\d)/, '$1.$2')
            .replace(/(\d{3})(\d)/, '$1.$2')
            .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    };

    const formatPhone = (value: string) => {
        return value
            .replace(/\D/g, '')
            .replace(/(\d{2})(\d)/, '($1) $2')
            .replace(/(\d{5})(\d)/, '$1-$2')
            .replace(/(\d{4})(\d)/, '$1-$2');
    };

    const formatRG = (value: string) => {
        return value
            .replace(/\D/g, '')
            .replace(/(\d{2})(\d)/, '$1.$2')
            .replace(/(\d{3})(\d)/, '$1.$2')
            .replace(/(\d{3})(\d{1})$/, '$1-$2');
    };
    
    const unformatValue = (value: string) => {
        return value.replace(/\D/g, '');
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const payload = {
            ...formData,
            cpf: unformatValue(formData.cpf),
            rgNumber: unformatValue(formData.rgNumber),
            phoneNumber: unformatValue(formData.phoneNumber),
            photoUrl: "https://samsungbrshop.vtexassets.com/arquivos/ids/236506/_0000s_0018_SM-Q509_001_Front_Titanium-Black.jpg?v=638614865557470000",
        };

        try {
            const response = await axios.post('http://localhost:8080/users', payload);
            console.log('Usuário registrado com sucesso:', response.data);            
        } catch (error) {
            console.error('Erro no envio:', error);
        }
    };

    return (
        <Card className="w-full max-w-lg mx-auto">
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
                                    handleInputChange('password', e.target.value)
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
                                handleInputChange('cpf', formatted);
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
                                handleInputChange('rgNumber', formatted);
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
                                handleInputChange('phoneNumber', formatted);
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
                            value={formData.companyId}
                            required
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Selecione sua empresa" />
                            </SelectTrigger>
                            <SelectContent>
                                {companies.length > 0 ? (
                                    companies.map((company) => (
                                        <SelectItem
                                            key={company.companyId}
                                            value={company.companyId}
                                        >
                                            {company.name}
                                        </SelectItem>
                                    ))
                                ) : (
                                    <SelectItem value="loading" disabled>
                                        Carregando empresas...
                                    </SelectItem>
                                )}
                            </SelectContent>
                        </Select>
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

