'use client';

import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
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
import axios from 'axios';

interface FormData {
    email: string;
    password: string;
}

export function LoginForm({
    className,
    ...props
}: React.ComponentProps<'div'>) {
    const {
        register,
        handleSubmit,
        formState: { isSubmitting },
    } = useForm<FormData>();
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();

    const onSubmit = async (data: FormData) => {
        setError(null);
        try {
            const response = await axios.post(
                'http://localhost:8080/authenticate',
                data,
                {
                    headers: { 'Content-Type': 'application/json' },
                },
            );

            const { token } = response.data;
            localStorage.setItem('token', token);
            await router.push('/');
        } catch (err: any) {
            const msg = err.response?.data?.message;
            setError(
                typeof msg === 'string'
                    ? msg
                    : String(msg) || 'Erro ao fazer login',
            );
        }
    };

    return (
        <div className={cn('flex flex-col gap-6', className)} {...props}>
            <Card>
                <CardHeader className="text-center">
                    <CardTitle className="text-xl text-verde-t2m">
                        Bem vindo
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        {error && (
                            <p className="text-sm text-red-500 text-center">
                                {error}
                            </p>
                        )}

                        {/* Campos de e-mail e senha */}
                        <div className="grid gap-6">
                            <div className="grid gap-3 text-verde-t2m">
                                <Label htmlFor="email">E-mail</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="Luiza@email.com"
                                    required
                                    {...register('email')}
                                />
                            </div>
                            <div className="grid gap-3 text-verde-t2m">
                                <div className="flex items-center">
                                    <Label htmlFor="password">Senha</Label>
                                    <a
                                        href="/recovery"
                                        className="ml-auto text-sm underline-offset-4 hover:underline"
                                    >
                                        Esqueceu sua senha?
                                    </a>
                                </div>
                                <Input
                                    id="password"
                                    type="password"
                                    required
                                    {...register('password')}
                                />
                            </div>
                            <Button
                                type="submit"
                                className="w-full bg-verde-t2m hover:bg-verde-hover"
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? 'Entrando...' : 'Entrar'}
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>

            <div className="text-center text-sm text-verde-t2m">
                Não possui uma conta?{' '}
                <a href="/request-collaborator" className="underline underline-offset-4">
                    Crie uma conta
                </a>
            </div>

            <div className="text-center text-xs text-muted-foreground">
                Ao selecionar 'Entrar', o usuário concorda com os{' '}
                <a href="#">Termos de Uso</a> e{' '}
                <a href="#">Política de Privacidade</a>.
            </div>
        </div>
    );
}
