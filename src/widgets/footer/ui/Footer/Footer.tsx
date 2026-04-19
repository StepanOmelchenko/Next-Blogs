export function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-zinc-50 py-8 dark:border-zinc-800 dark:bg-black">
      <div className="mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center px-6">
          <div className="mb-6 md:mb-0">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-6 w-6 rounded-lg bg-blue-600 flex items-center justify-center">
                <span className="text-white font-bold text-xs">N</span>
              </div>
              <span className="font-semibold text-zinc-900 dark:text-white">NextApp</span>
            </div>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Built with Next.js 15 and Tailwind CSS
            </p>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-zinc-300 dark:border-zinc-700 text-center">
          <p className="text-sm text-zinc-500 dark:text-zinc-500">
            © 2026 NextApp. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
