import { ReactNode } from 'react';

export const CenteredLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-zinc-50 dark:bg-black p-4">
      <div className="w-full max-w-md">
        {/* Карточка формы */}
        <div className="bg-white dark:bg-zinc-900 shadow-xl rounded-2xl border border-zinc-200 dark:border-zinc-800 p-8">
          {children}
        </div>

        {/* Опциональный футер под формой */}
        <p className="mt-8 text-center text-sm text-zinc-500 dark:text-zinc-500">
          © {new Date().getFullYear()} NextApp. All rights reserved.
        </p>
      </div>
    </div>
  );
};
