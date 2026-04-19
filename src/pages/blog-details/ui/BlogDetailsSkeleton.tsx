export function BlogDetailsSkeleton() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 dark:bg-black animate-pulse">
      <main className="flex flex-1 w-full max-w-4xl flex-col items-center py-32 px-16 bg-white dark:bg-black">
        <div className="w-full">
          {/* Кнопка "Back to Blog" */}
          <div className="h-4 w-32 bg-zinc-200 dark:bg-zinc-800 rounded mb-8" />

          {/* Категория и Дата */}
          <div className="flex items-center gap-4 mb-8">
            <div className="h-6 w-20 bg-blue-100 dark:bg-blue-900 rounded-full" />
            <div className="h-4 w-40 bg-zinc-200 dark:bg-zinc-800 rounded" />
          </div>

          {/* Заголовок (две строки для реалистичности) */}
          <div className="h-10 md:h-12 w-full bg-zinc-200 dark:bg-zinc-800 rounded mb-3" />
          <div className="h-10 md:h-12 w-2/3 bg-zinc-200 dark:bg-zinc-800 rounded mb-6" />

          {/* Аннотация (Excerpt) */}
          <div className="space-y-2 mb-10">
            <div className="h-5 w-full bg-zinc-100 dark:bg-zinc-800 rounded" />
            <div className="h-5 w-full bg-zinc-100 dark:bg-zinc-800 rounded" />
            <div className="h-5 w-1/2 bg-zinc-100 dark:bg-zinc-800 rounded" />
          </div>

          {/* Блок автора */}
          <div className="flex items-center mb-12 pb-8 border-b border-zinc-200 dark:border-zinc-800">
            <div className="h-12 w-12 rounded-full bg-zinc-200 dark:bg-zinc-800 mr-4" />
            <div className="space-y-2">
              <div className="h-4 w-32 bg-zinc-200 dark:bg-zinc-800 rounded" />
              <div className="h-3 w-24 bg-zinc-100 dark:bg-zinc-800 rounded" />
            </div>
          </div>

          {/* Основной контент (имитация текста) */}
          <div className="space-y-6 mb-12">
            <div className="h-4 w-full bg-zinc-100 dark:bg-zinc-800 rounded" />
            <div className="h-4 w-full bg-zinc-100 dark:bg-zinc-800 rounded" />
            <div className="h-4 w-3/4 bg-zinc-100 dark:bg-zinc-800 rounded" />
            <div className="h-4 w-full bg-zinc-100 dark:bg-zinc-800 rounded" />
          </div>

          {/* Теги */}
          <div className="mb-12">
            <div className="h-6 w-16 bg-zinc-200 dark:bg-zinc-800 rounded mb-4" />
            <div className="flex gap-2">
              <div className="h-7 w-16 bg-zinc-100 dark:bg-zinc-800 rounded-full" />
              <div className="h-7 w-20 bg-zinc-100 dark:bg-zinc-800 rounded-full" />
              <div className="h-7 w-14 bg-zinc-100 dark:bg-zinc-800 rounded-full" />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
