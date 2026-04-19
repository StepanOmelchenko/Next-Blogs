import Link from 'next/link';

export function HomePage() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-5xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-5xl font-bold text-zinc-900 dark:text-white mb-6">
            Welcome to Our Next.js Application
          </h1>
          <p className="text-xl text-zinc-600 dark:text-zinc-300 mb-10">
            A modern web application built with Next.js 15, featuring About and Blog pages with
            seamless navigation.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-16">
            <Link
              href="/about"
              className="px-8 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
            >
              Learn About Us
            </Link>
            <Link
              href="/blog"
              className="px-8 py-3 border border-zinc-300 text-zinc-700 font-medium rounded-lg hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-900 transition-colors"
            >
              Explore Our Blog
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full mt-16">
          <div className="bg-zinc-50 dark:bg-zinc-900 p-8 rounded-2xl border border-zinc-200 dark:border-zinc-800">
            <div className="h-12 w-12 rounded-xl bg-blue-100 dark:bg-blue-900 flex items-center justify-center mb-6">
              <svg
                className="h-6 w-6 text-blue-600 dark:text-blue-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-zinc-900 dark:text-white mb-3">About Page</h3>
            <p className="text-zinc-600 dark:text-zinc-400 mb-4">
              Learn about our mission, values, and technology stack. Discover what drives our team
              and the principles we follow.
            </p>
            <Link
              href="/about"
              className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-medium inline-flex items-center"
            >
              Visit About page
              <svg className="ml-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </Link>
          </div>

          <div className="bg-zinc-50 dark:bg-zinc-900 p-8 rounded-2xl border border-zinc-200 dark:border-zinc-800">
            <div className="h-12 w-12 rounded-xl bg-green-100 dark:bg-green-900 flex items-center justify-center mb-6">
              <svg
                className="h-6 w-6 text-green-600 dark:text-green-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-zinc-900 dark:text-white mb-3">Blog Page</h3>
            <p className="text-zinc-600 dark:text-zinc-400 mb-4">
              Explore our latest articles, tutorials, and insights about web development, Next.js,
              React, and modern technologies.
            </p>
            <Link
              href="/blog"
              className="text-green-600 dark:text-green-400 hover:text-green-800 dark:hover:text-green-300 font-medium inline-flex items-center"
            >
              Visit Blog page
              <svg className="ml-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </Link>
          </div>

          <div className="bg-zinc-50 dark:bg-zinc-900 p-8 rounded-2xl border border-zinc-200 dark:border-zinc-800">
            <div className="h-12 w-12 rounded-xl bg-purple-100 dark:bg-purple-900 flex items-center justify-center mb-6">
              <svg
                className="h-6 w-6 text-purple-600 dark:text-purple-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-zinc-900 dark:text-white mb-3">Navigation</h3>
            <p className="text-zinc-600 dark:text-zinc-400 mb-4">
              Seamlessly navigate between pages using the responsive navigation bar at the top and
              footer links at the bottom.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 text-xs font-medium rounded-full">
                Home
              </span>
              <span className="px-3 py-1 bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 text-xs font-medium rounded-full">
                About
              </span>
              <span className="px-3 py-1 bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 text-xs font-medium rounded-full">
                Blog
              </span>
            </div>
          </div>
        </div>

        <div className="mt-20 pt-12 border-t border-zinc-200 dark:border-zinc-800 w-full">
          <h2 className="text-3xl font-bold text-zinc-900 dark:text-white text-center mb-8">
            Quick Navigation
          </h2>
          <div className="flex flex-col md:flex-row justify-center gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-2">3</div>
              <div className="text-zinc-700 dark:text-zinc-300">Pages</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600 dark:text-green-400 mb-2">6</div>
              <div className="text-zinc-700 dark:text-zinc-300">Blog Posts</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600 dark:text-purple-400 mb-2">
                100%
              </div>
              <div className="text-zinc-700 dark:text-zinc-300">Responsive</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600 dark:text-orange-400 mb-2">
                Fast
              </div>
              <div className="text-zinc-700 dark:text-zinc-300">Performance</div>
            </div>
          </div>

          <div className="mt-10 text-center">
            <p className="text-zinc-600 dark:text-zinc-400">
              Use the navigation bar at the top to switch between pages, or click the buttons above
              to explore.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
