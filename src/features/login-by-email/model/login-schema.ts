import { z } from 'zod';

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, { message: 'Email обязателен' })
    .email({ message: 'Пожалуйста, введите корректный email адрес' }),
  password: z
    .string()
    .min(1, { message: 'Пароль обязателен' })
    .min(6, { message: 'Пароль должен содержать не менее 6 символов' }),
  rememberMe: z.boolean().optional(),
});

export type LoginFormData = z.infer<typeof loginSchema>;
