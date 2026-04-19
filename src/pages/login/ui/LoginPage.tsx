import { LoginForm } from '@/features/login-by-email';

export function LoginPage() {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">С возвращением</h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          Войдите в свой аккаунт, чтобы продолжить
        </p>
      </div>

      <LoginForm />
    </div>
  );
}
