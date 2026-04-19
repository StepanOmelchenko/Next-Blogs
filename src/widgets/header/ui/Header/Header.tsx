import { LoginBtn } from '@/src/shared/ui';
import { Navigation } from '@/src/widgets/header/ui/Navigation/Navigation';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white/95 backdrop-blur supports-backdrop-filter:bg-white/60 dark:border-zinc-800 dark:bg-black/95">
      <div className="container mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Navigation />
        <LoginBtn />
      </div>
    </header>
  );
}
