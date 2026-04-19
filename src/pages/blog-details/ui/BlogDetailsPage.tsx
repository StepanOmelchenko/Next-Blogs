'use client';

import Link from 'next/link';
import { notFound } from 'next/navigation';

import { useGetBySlugQuery } from '@/entities/blogs';
import { BlogDetailsSkeleton } from '@/src/pages/blog-details';

interface BlogDetailsPageProps {
  slug: string;
}

export function BlogDetailsPage({ slug }: BlogDetailsPageProps) {
  const { data: blog, isLoading, isError } = useGetBySlugQuery(slug);

  if (isLoading) return <BlogDetailsSkeleton />;

  // Если API вернуло ошибку или пост не найден
  if (isError || !blog) {
    notFound();
  }

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-4xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black">
        <div className="w-full">
          <Link
            href="/blog"
            className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 mb-8"
          >
            <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Back to Blog
          </Link>

          <div className="mb-8">
            <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs font-medium rounded-full">
              {blog.category}
            </span>
            <span className="ml-4 text-sm text-zinc-500 dark:text-zinc-400">
              {blog.date} • {blog.readTime}
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-zinc-900 dark:text-white mb-6">
            {blog.title}
          </h1>

          <p className="text-xl text-zinc-600 dark:text-zinc-300 mb-10">{blog.excerpt}</p>

          <div className="flex items-center mb-12 pb-8 border-b border-zinc-200 dark:border-zinc-800">
            <div className="h-12 w-12 rounded-full bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center mr-4">
              <span className="font-semibold text-zinc-700 dark:text-zinc-300">
                {blog.author.avatar}
              </span>
            </div>
            <div>
              <h4 className="font-semibold text-zinc-900 dark:text-white">{blog.author.name}</h4>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">{blog.author.role}</p>
            </div>
          </div>

          <div
            className="prose prose-lg dark:prose-invert max-w-none mb-12"
            dangerouslySetInnerHTML={{ __html: blog.content }}
          />

          <div className="mb-12">
            <h3 className="text-xl font-semibold text-zinc-900 dark:text-white mb-4">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {blog.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 text-sm rounded-full"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-8 border-t border-zinc-200 dark:border-zinc-800">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div>
                <h3 className="text-xl font-semibold text-zinc-900 dark:text-white mb-2">
                  Enjoyed this article?
                </h3>
                <p className="text-zinc-600 dark:text-zinc-400">
                  Share it with your network or explore more posts.
                </p>
              </div>

              <div className="mt-4 md:mt-0 flex gap-4">
                <Link
                  href="/blog"
                  className="px-6 py-2 border border-zinc-300 text-zinc-700 font-medium rounded-lg hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-900 transition-colors"
                >
                  View All Posts
                </Link>
                <button className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors">
                  Share Article
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
