import { CardSkeleton } from './CardSceleton';

export function BlogPageSkeleton() {
  return (
    <div className="flex flex-col flex-1 items-center bg-zinc-50 dark:bg-black min-h-screen">
      <main className="flex flex-1 w-full max-w-4xl flex-col py-32 px-16 bg-white dark:bg-black">
        <div className="w-full">
          {/* Заголовок страницы */}
          <div className="h-10 w-32 bg-zinc-200 dark:bg-zinc-800 rounded mb-2 animate-pulse" />
          <div className="h-4 w-64 bg-zinc-100 dark:bg-zinc-800 rounded mb-10 animate-pulse" />

          {/* Сетка из 6 карточек */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <CardSkeleton key={i} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
