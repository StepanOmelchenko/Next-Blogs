'use client';

import Link from 'next/link';

import { useGetListInfoQuery } from '@/entities/blogs';

import { BlogPageSkeleton } from './BlogPageSkeleton';

export function BlogPage() {
  const { data, isLoading, isError } = useGetListInfoQuery();

  if (isLoading) return <BlogPageSkeleton />;
  if (isError) return <div>Ошибка загрузки</div>;
  if (!data || data.length === 0) return <div>Статей пока нет...</div>;

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-4xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black">
        <div className="w-full">
          <h1 className="text-4xl font-bold text-zinc-900 dark:text-white mb-2">Blog</h1>
          <p className="text-zinc-600 dark:text-zinc-400 mb-10">
            Latest articles, tutorials, and insights about web development
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {data?.map((post) => (
              <article
                key={post.id}
                className="bg-zinc-50 dark:bg-zinc-900 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300 border border-zinc-200 dark:border-zinc-800"
              >
                <div className="flex justify-between items-start mb-4">
                  <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs font-medium rounded-full">
                    {post.category}
                  </span>
                  <span className="text-xs text-zinc-500 dark:text-zinc-400">{post.date}</span>
                </div>

                <h2 className="text-xl font-semibold text-zinc-900 dark:text-white mb-3">
                  {post.title}
                </h2>

                <p className="text-zinc-600 dark:text-zinc-300 mb-4 text-sm">{post.excerpt}</p>

                <div className="flex justify-between items-center mt-6 pt-4 border-t border-zinc-200 dark:border-zinc-800">
                  <span className="text-xs text-zinc-500 dark:text-zinc-400">{post.readTime}</span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 text-sm font-medium"
                  >
                    Read more →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
