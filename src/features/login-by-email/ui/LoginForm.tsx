'use client';

import { useForm } from 'react-hook-form';

import { zodResolver } from '@hookform/resolvers/zod';

import { Checkbox, Input, SubmitButton } from '@/shared/ui';

import { loginSchema } from '../model/login-schema';
import type { LoginFormData } from '../model/login-schema';

export function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false,
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    console.log('Form submitted:', data);
    await new Promise((resolve) => setTimeout(resolve, 1000));

    alert(`Вход выполнен успешно! Добро пожаловать, ${data.email}`);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <Input
        id="email"
        label="Email адрес"
        type="email"
        placeholder="ваш@example.com"
        error={errors.email?.message}
        {...register('email')}
      />

      <Input
        id="password"
        label="Пароль"
        type="password"
        placeholder="••••••••"
        error={errors.password?.message}
        {...register('password')}
      />

      <div className="flex items-center justify-between">
        <Checkbox id="rememberMe" label="Запомнить меня" {...register('rememberMe')} />
        <a
          href="#"
          className="text-sm font-medium text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300 transition-colors"
        >
          Забыли пароль?
        </a>
      </div>

      <SubmitButton type="submit" isLoading={isSubmitting}>
        Войти
      </SubmitButton>
    </form>
  );
}
