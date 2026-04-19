export function CardSkeleton() {
  return (
    <div className="bg-white dark:bg-zinc-900 rounded-xl p-6 border border-zinc-200 dark:border-zinc-800 animate-pulse">
      <div className="flex justify-between items-start mb-4">
        {/* Категория */}
        <div className="h-6 w-16 bg-zinc-200 dark:bg-zinc-800 rounded-full" />
        {/* Дата */}
        <div className="h-3 w-12 bg-zinc-100 dark:bg-zinc-800 rounded" />
      </div>

      {/* Заголовок */}
      <div className="h-6 w-full bg-zinc-200 dark:bg-zinc-800 rounded mb-3" />
      <div className="h-6 w-2/3 bg-zinc-200 dark:bg-zinc-800 rounded mb-4" />

      {/* Текст */}
      <div className="space-y-2 mb-4">
        <div className="h-3 w-full bg-zinc-100 dark:bg-zinc-800 rounded" />
        <div className="h-3 w-full bg-zinc-100 dark:bg-zinc-800 rounded" />
      </div>

      {/* Футер карточки */}
      <div className="flex justify-between items-center mt-6 pt-4 border-t border-zinc-100 dark:border-zinc-800">
        <div className="h-3 w-16 bg-zinc-100 dark:bg-zinc-800 rounded" />
        <div className="h-4 w-20 bg-zinc-200 dark:bg-zinc-800 rounded" />
      </div>
    </div>
  );
}
